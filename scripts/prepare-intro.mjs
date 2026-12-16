// Prepare Ashok's black-backed 1080x1920, 24fps film. The right half of the
// output is an opacity matte, kept frame-accurate by encoding it with the RGB.
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { mkdirSync } from 'node:fs'
import { pipeline } from 'node:stream/promises'

const ffmpeg = process.env.FFMPEG || 'ffmpeg'
const source = process.argv[2]
if (!source) throw new Error('Pass the path to final.mp4')
const dir = 'public/assets/character'
mkdirSync(dir, { recursive: true })
const width = 576, height = 1280, size = width * height
const run = args => spawn(ffmpeg, ['-loglevel', 'error', '-y', ...args], {
  stdio: ['pipe', 'pipe', 'inherit']
})
async function done(child) {
  const [code] = await once(child, 'close')
  if (code !== 0) throw new Error('FFmpeg exited with ' + code)
}

// Track the silhouette by scanline. Ashok stands in the same spot throughout.
// Keep the dark hair and clothing inside the outline, including both shoes.
function matte(rgb) {
  const mask = Buffer.alloc(size)
  for (let i = 0; i < size; i++) {
    const k = i * 3
    const r = rgb[k], g = rgb[k + 1], b = rgb[k + 2]
    if (Math.max(r, g, b) >= (i >= 540 * width ? 5 : 11)) mask[i] = 255
    // Suppress green spill in the source around the edge of the subject.
    if (g > Math.max(r, b)) rgb[k + 1] = Math.round((r + b) / 2)
  }
  for (let y = 0; y < height; y++) {
    const row = mask.subarray(y * width, (y + 1) * width)
    function fillSpan(min, max) {
      while (min < max && !row[min]) min++
      while (min < max && !row[max]) max--
      if (max > min) row.fill(255, min, max + 1)
    }
    if (y < 400) fillSpan(0, width - 1)
    // Keep the gaps between the sleeves and waist transparent.
    else if (y < 721) fillSpan(212, 406)
    else {
      fillSpan(171, 309)
      fillSpan(313, 455)
    }
  }
  // Trim the dark fringe, then feather the contour.
  // Close small gaps along the outline left by video compression.
  for (let i = 546 * width; i < size - 8 * width; i++) {
    if (mask[i] && !mask[i+width]) {
      for (let j = 2; j <= 8; j++) {
        if (!mask[i + j*width]) continue
        for (let k = 1; k < j; k++) mask[i + k*width] = 255
        break
      }
    }
  }
  const edge = Buffer.alloc(size)
  const alpha = Buffer.alloc(size)
  for (let i = width; i < size - width; i++) {
    if (mask[i] === 255 && mask[i-1] === 255 && mask[i+1] === 255 &&
        mask[i-width] === 255 && mask[i+width] === 255) edge[i] = 255
  }
  for (let i = width + 1; i < size - width - 1; i++) {
    const sum = edge[i-1] + edge[i] + edge[i+1] +
      edge[i-width-1] + edge[i-width] + edge[i-width+1] +
      edge[i+width-1] + edge[i+width] + edge[i+width+1]
    alpha[i] = Math.round(sum / 9)
  }
  return alpha
}

// Leave room for the outstretched hand on the left at 1.2 seconds.
const decode = run(['-i', source, '-vf', 'scale=720:1280:flags=lanczos,crop=576:1280:42:0',
  '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'])
const encode = run(['-f', 'rawvideo', '-s', '1152x1280', '-pix_fmt', 'rgb24', '-r', '24',
  '-i', 'pipe:0', '-i', source, '-map', '0:v:0', '-map', '1:a:0',
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p',
  '-movflags', '+faststart', '-c:a', 'aac', '-b:a', '128k', dir + '/intro.mp4'])
async function* pack(stream) {
  let first = true, offset = 0
  const rgb = Buffer.alloc(size * 3)
  for await (const chunk of stream) {
    let pos = 0
    while (pos < chunk.length) {
      const copied = chunk.copy(rgb, offset, pos)
      pos += copied
      offset += copied
      if (offset !== rgb.length) continue
      offset = 0
      const alpha = matte(rgb)
      const frame = Buffer.alloc(size * 6)
      const poster = first && Buffer.alloc(size * 4)
      for (let y = 0; y < height; y++) {
        const start = y * width
        rgb.copy(frame, start * 6, start * 3, (start + width) * 3)
        let k = start * 6 + width * 3
        for (let i = start; i < start + width; i++) {
          frame[k++] = frame[k++] = frame[k++] = alpha[i]
          if (poster) {
            poster[i*4] = rgb[i*3]
            poster[i*4+1] = rgb[i*3+1]
            poster[i*4+2] = rgb[i*3+2]
            poster[i*4+3] = alpha[i]
          }
        }
      }
      if (poster) {
        const still = run(['-f', 'rawvideo', '-s', '576x1280', '-pix_fmt', 'rgba',
          '-i', 'pipe:0', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '94', dir + '/poster.webp'])
        const ready = done(still)
        still.stdin.end(poster)
        await ready
        first = false
      }
      yield frame
    }
  }
}
await Promise.all([done(decode), done(encode), pipeline(decode.stdout, pack, encode.stdin)])
