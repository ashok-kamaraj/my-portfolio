import { useEffect, useRef, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { person } from '../data/portfolio'

const poster = '/assets/character/poster.webp'
type Status = 'idle' | 'playing' | 'paused' | 'ended' | 'error'
const labels = { idle: 'Play intro', playing: 'Pause intro', paused: 'Resume intro', ended: 'Replay intro', error: 'Retry intro' }

// The two halves share a decoder, timestamp and audio track, so even a
// dropped frame can't separate the moving portrait from its silhouette.
function renderFilm(video: HTMLVideoElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  const buffer = document.createElement('canvas')
  const w = buffer.width = canvas.width * 2
  const h = buffer.height = canvas.height
  const source = buffer.getContext('2d', { willReadFrequently: true })
  if (!ctx || !source) return () => {}
  let handle = 0
  const perFrame = typeof video.requestVideoFrameCallback === 'function'
  let previous = -1
  function draw() {
    if (video.readyState >= 2 && !video.ended && video.currentTime !== previous) {
      previous = video.currentTime
      source!.drawImage(video, 0, 0, w, h)
      const frame = source!.getImageData(0, 0, w, h)
      const pixels = frame.data
      const half = w * 2
      for (let row = 0; row < pixels.length; row += half * 2) {
        for (let i = row; i < row + half; i += 4) {
          const alpha = pixels[i + half]
          pixels[i + 3] = alpha < 12 ? 0 : alpha > 243 ? 255 : alpha
        }
      }
      ctx!.putImageData(frame, 0, 0, 0, 0, w / 2, h)
      canvas.dataset.ready = 'true'
    }
    handle = perFrame ? video.requestVideoFrameCallback(draw) : requestAnimationFrame(draw)
  }
  draw()
  return () => perFrame ? video.cancelVideoFrameCallback(handle) : cancelAnimationFrame(handle)
}

export function Intro() {
  const video = useRef<HTMLVideoElement>(null)
  const portrait = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const playing = status === 'playing'
  const active = playing || status === 'paused'
  useEffect(() => {
    const film = video.current!
    const canvas = portrait.current!
    if (!active) delete canvas.dataset.ready
    if (playing) return renderFilm(film, canvas)
  }, [playing, active])

  useEffect(() => {
    const film = video.current!
    const observer = new IntersectionObserver(([view]) => {
      if (!view.isIntersecting && !film.paused) film.pause()
    })
    observer.observe(portrait.current!.parentElement!)
    return () => observer.disconnect()
  }, [])

  async function toggle() {
    const film = video.current!
    if (!film.paused) return film.pause()
    if (film.error) film.load()
    if (film.ended) film.currentTime = 0
    try { await film.play() } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setStatus('error')
    }
  }

  const Icon = playing ? Pause : status === 'ended' ? RotateCcw : Play
  return <>
    <div className="character" data-enter-media="">
      <img width="576" height="1280" src={poster} alt={person.name} fetchPriority="high" data-source="client" data-subject="Ashok" />
      <canvas ref={portrait} width="576" height="1280" aria-hidden="true" />
      <video hidden playsInline preload="none" ref={video} src="/assets/character/intro.mp4"
        onPlay={() => setStatus('playing')}
        onPause={e => setStatus(e.currentTarget.ended ? 'ended' : 'paused')}
        onEnded={() => setStatus('ended')} onError={() => setStatus('error')} />
    </div>
    <div className="intro-controls">
      <button className="listen" type="button" onClick={toggle} data-playing={playing} aria-describedby="transcript">
        <span className="play-disc"><Icon size={15} fill={status === 'ended' ? 'none' : 'currentColor'} /></span>
        <span>{labels[status]}</span>
        <span className="wave" aria-hidden="true">{[6,12,9,19,12,24,15,8,15,11,20,9,14,6,10,4].map((v,i) =>
          <i key={i} style={{height:v, animationDelay: -i * 0.13 + 's'}} />)}</span>
        <span className="runtime">0:07</span>
      </button>
      {status === 'error' && <a href="#about" role="status">Read the introduction</a>}
      <span id="transcript" className="visually-hidden">{person.speech}</span>
    </div>
  </>
}
