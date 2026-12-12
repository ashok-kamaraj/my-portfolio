GATE: OPEN 16 (rounds used up)

# Ashok Kamaraj portfolio review

## Five waived checks

| Check | Element | Reason |
| --- | --- | --- |
| `photo-print` | `div.character` | The canvas composites the matching opacity track during intro playback. The supplied portrait stays in full colour. |
| `one-heading` | `section#achievements` | The checker counted the October date selector as a second section heading. Only one section heading is visible there. |
| `container-edges` | `div.mo-lc__stage` | The line-carries-colour animation supplies an inset transition layer inside the full-width footer. |
| `spill` | `div.character > img` | The name is a backdrop. The full-height portrait intentionally extends below the letters and stays within the viewport. |
| `hero-lines` | `section.hero h1` | The checker substitutes 42 characters. The actual heading Full Stack Developer occupies two lines at the tested phone size. |

## Open design findings

The design checker ran three times. It still reports 16 failures and 24 nonblocking warnings. The table lists every remaining failure. The width column gives the tested viewport widths in pixels.

| # | Check | Width | Location | Observation |
| --- | --- | --- | --- | --- |
| 1 | `no-visual` | 1440, 390 | Skills | The interactive table and tool icons are the visual focus. The checker expects an additional image or effect. |
| 2 | `no-visual` | 1440, 390 | Selected work | The checker did not recognize the three HTML previews as illustrations. |
| 3 | `no-visual` | 1440, 390 | Study notes | The section uses expandable questions with one highlighted answer and no separate picture. |
| 4 | `no-visual` | 1440, 390 | Experience | Large selectable dates and an adjacent description carry the section. |
| 5 | `no-visual` | 1440, 390 | Proud moments | The section uses numerical cards with icons and animated totals. |
| 6 | `off-grid` | 1440 | First study row | The panel begins at 622 px. Its contents have 24 px of padding. |
| 7 | `container-edges` | 1440 | Chatbot technology labels | The first label begins 42 px inside the panel edge. |
| 8 | `container-edges` | 1440 | Chatbot title and description | The copy starts 32 px inside the project card. |
| 9 | `container-edges` | 1440 | Open chatbot panel | The card ends at 1138 px to leave room for the two collapsed project controls. |
| 10 | `split-pair` | 1440 | Chatbot text and preview | The top edges differ by 64 px because the copy is vertically centered. |
| 11 | `off-grid` | 390 | Study row numbers | The numbers are inset 13.5 px from the phone margin. |
| 12 | `edge-left` | 1440 | Engineering notes, left edge | The collapsed control starts at 1152 px between adjacent cards. |
| 13 | `edge-right` | 1440 | Engineering notes, right edge | The control ends at 1253 px to leave room for the third project. |
| 14 | `edge-left` | 1440 | Portfolio, left edge | The third project control starts at 1267 px. |
| 15 | `edge-left` | 1440, 390 | First study answer | The answer aligns with the question text inside the row, inset from the number. |
| 16 | `neighbour` | 390 | About and Skills | At one phone scroll position, 126 px of the following section appear below About. |

## Design and content

This software portfolio uses Ashok Kamaraj’s name and initials. The first video guided the layout. It is absent from the published assets. The ivory canvas, sand panels and navy text keep the portrait distinct and match the recording. Instrument Sans carries the headings and text, Instrument Serif italic marks key phrases, and DM Mono labels tools and dates. A floating index and pill controls adapt the skill’s navigation and button styles to the reference. The chapters have generous spacing and finish with a dark, type-led contact section.

The main effect is the talking character from `final.mp4`. A still appears first and a canvas combines the picture and its opacity mask on playback. The 1.63 MB film starts on request. Dark edges may retain a slight fringe from the source background. CSS perspective gives the ID card depth. The introduction uses the skill’s word highlight and a moving line leads into the footer. The site uses no additional 3D model or stock scene.

The writing uses first person, short technical descriptions and examples that a reader can check in public code.

| Copy warning | Why it remains |
| --- | --- |
| `copy-stat-strip` | The numbered tools and three linked figures follow the reference. Each figure has a source. |
| `copy-numbered` | Cell numbers give each tool a position in the periodic table. |
| `copy-eyebrows` | Section labels and numbers mirror the reference and help readers scan the long page. |

## Checks

- `npm run build` and `npm test` passed. The tests check the home page, three case studies, 24 skills, local files, anchor destinations, duplicate IDs and accessibility references.
- Chrome interaction tests covered the intro’s silent starting state, first frame, pause, resume, natural end and replay. They also covered the ID flip, skill filters and details, project selection, study rows, keyboard timeline, floating navigation and phone menu.
- Layout review included phone, tablet and desktop sizes from 320 to 1920 pixels wide, plus reduced motion. The extended consistency scan was interrupted during an earlier revision. The final design check ran separately on the production home page.
- One local Chrome performance run had zero failures and five warnings. Both widths flagged 477.9 KiB of parsed JavaScript and three font families. The phone run also flagged the shared 576 px portrait in two smaller slots. Reusing the same high-resolution portrait avoids a second image request.

| Viewport width | Initial transfer | Largest contentful paint | Layout shift | Broken requests |
| --- | ---: | ---: | ---: | ---: |
| 1440 px | 422.3 KiB | 2176 ms | 0.001 | 0 |
| 390 px | 421.9 KiB | 348 ms | 0.006 | 0 |

These are local measurements. Browser playback tests were muted. Speaker output, physical phones, Safari, Firefox and live hosting remain unverified.

## Personal information and assets

- The introduction and [public profile](https://github.com/ashok-kamaraj) supply the name, role, interests and 12 years in IT. The [chatbot](https://github.com/ashok-kamaraj/ai-engineering-roadmap/tree/main/section-01-llm-and-rag/project-01-ai-chatbot) supplies the ten tests, and the [notes](https://github.com/ashok-kamaraj/ai-engineering-roadmap/blob/main/docs/project-01-ai-chatbot-concepts.md) supply seven topics. Dates refer to public project activity. The skills include tools used to build this site. The checker listed no assumed claims.
- The three entries cover the chatbot, its engineering notes and this portfolio. The terminal, notes and website previews in [Work.tsx](src/sections/Work.tsx) are HTML illustrations. The timeline omits unverified employers, degrees and schools. No résumé, private email or LinkedIn link was supplied.
- [intro.mp4](public/assets/character/intro.mp4) supplies the motion and sound. [poster.webp](public/assets/character/poster.webp) supplies the resting character, ID photo and portfolio preview portrait. [share.jpg](public/share.jpg) is a preview of the home page. All personal imagery comes from the supplied film. There are no stock stand-ins or missing art slots.
- The contact action opens a **public GitHub issue** for the visitor to compose. No issue has been filed. There is no contact form or placeholder address. The portfolio uses the existing name, so there was no new brand name to research. A public domain for canonical and share links remains undecided.
- Edit [portfolio.ts](src/data/portfolio.ts) to change the public details. The [README](README.md) covers local setup, production builds and rebuilding the intro.
