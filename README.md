# Ashok Kamaraj’s portfolio

The site uses React, TypeScript, Vite, Tailwind CSS, GSAP, Lenis and Motion. The build writes the home page and each case study as static HTML, then React adds the interactions.

## Local development

Use Node 22.12 or later. Run `npm ci` and `npm run dev`. Run `npm run build` for a production build in `dist/` and `npm run preview` to serve that build locally. The site expects to be served from a domain root over HTTP or HTTPS.

## Content

Edit [portfolio.json](src/data/portfolio.json) for the personal introduction, contact details, skills, project descriptions, learning topics, experience, achievements and links. The React components read this file through a small typed adapter. Add projects to the `projects` array and run `npm run build` to generate their case-study pages. Skill icons are optional. Use a filename from `public/assets/icons/` for an icon.

The project descriptions and figures use the [public profile](https://github.com/ashok-kamaraj), [chatbot source and tests](https://github.com/ashok-kamaraj/ai-engineering-roadmap/tree/main/section-01-llm-and-rag/project-01-ai-chatbot) and [engineering notes](https://github.com/ashok-kamaraj/ai-engineering-roadmap/blob/main/docs/project-01-ai-chatbot-concepts.md). The profile and counts are a snapshot. Update these when the source material changes.

The résumé supplied the experience, education, personal contact details and banking projects. The main contact button opens Gmail in a browser with `person.email` in the recipient field. The visible address uses `person.contact` as a mail-app link. Set the canonical and absolute share URLs in `index.html` after choosing a host.

## Intro film

The web files in `public/assets/character/` are ready to use. The poster is a still from the supplied film. The MP4 stores the character on the left and a matching grayscale mask on the right. [Intro.tsx](src/components/Intro.tsx) composites them during playback. The sound and picture use the same video clock. The video stays on its poster until the visitor selects the play control. Playback then starts with sound.

To rebuild the film from the original black-background, 1080 × 1920, 24 fps recording, install FFmpeg with libx264 and libwebp, put it on PATH or set the FFMPEG environment variable to its executable, then run

```sh
npm run prepare:intro -- "path/to/final.mp4"
```

This overwrites the two web assets. The mask is tuned for the supplied recording and its framing. For a different video, adjust [prepare-intro.mjs](scripts/prepare-intro.mjs) and review the silhouette in motion. Keep the original master outside the public directory.

## Motion

[motion.ts](src/motion.ts) controls wheel smoothing, section entrances, the ID swing and the counters. Touch scrolling stays native. The two straps meet at the pivot above the card. [About.tsx](src/sections/About.tsx) tracks the pointer and [identity.css](src/styles/identity.css) handles the tilt and flip independently. The ID uses `public/assets/character/editted-photo.png`. Keep `poster.webp` for the intro and portfolio preview.

## Checks

Use the menu and direct links on narrow and wide screens. Check play, pause, replay, the ID flip, skill selection and category filters. Check the project panels, all case-study URLs, learning rows and the date selector with a keyboard. Repeat with reduced motion enabled.

Tool marks are stored locally with [their attributions](public/assets/icons/icons-credits.json). The page uses the supplied design skill’s base CSS, motion layer and two scroll effects.
