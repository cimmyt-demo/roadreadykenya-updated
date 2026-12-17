# RoadWise Kenya

A standalone, offline-first driving theory trainer based on the supplied 33-page `Eduu.pdf` and road-sign chart. This is an **independent learning aid, not an official NTSA product or replacement for an instructor**.

## Run locally

Requires Node.js 20.19+ (22 LTS recommended) and npm.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. The development server is only a local tooling convenience, not application infrastructure. Core functionality is entirely frontend-only.

## Production build and checking

```sh
npm run build
npm run preview
npm test
```

`npm run build` type-checks TypeScript, bundles React, CSS and static resources into `dist/`, and generates a cache-versioned service worker with every production file, including all sign crops and the original PDF. `npm test` rebuilds and runs checks for curriculum coverage, questions, scoring, history, persistence, adaptive revision, chapter progress, backups, randomization, assets and simulated offline cache behavior. No API or database is required.

### Static deployment

- **Netlify**: build command `npm run build`, publish directory `dist`.
- **Vercel**: choose Vite preset, build command `npm run build`, output directory `dist`. Do not create server functions.
- **GitHub Pages**: build locally or in a GitHub Actions workflow, then deploy the contents of `dist/` to Pages. Relative assets and hash-based navigation work under a repository subpath.
- Other static hosts: serve the contents of `dist/` over HTTPS. No environment variables or secrets are needed.

Service workers need HTTPS in production or localhost in development. The development server deliberately does not install the production worker. To test PWA behavior locally, use the built production preview: open it once, wait for “Ready for offline study” in the app sidebar, then try loading the site and opening lessons/signs with your browser offline. Use the browser's PWA installation UI (or Add to Home Screen on supported mobile browsers). Each deployment has its own cache version; old RoadWise caches are cleaned on activation.

## Curriculum and source assets

- 18 units, in the order of the actual numbered unit headings in the document (the table of contents has a different order for units 16–18).
- 36 curated short lessons, each with learning objectives, explanations, practical examples and three questions.
- 108 theory questions + 83 image recognition questions (79 chart signs and four supplementary panels) = 191 unique question IDs.
- Each question identifies its source unit/page or chart sign ID. Answers are shuffled in the browser.
- Source snippets are available per unit under **View extracted source**. The complete original PDF and sign chart are bundled and accessible separately.
- The chart sign crops are in `public/assets/traffic-signs`. A photograph from the PDF cover is in `public/assets/lesson-images`.
- `scripts/extract_assets.py` can regenerate the sign crops and extracted source notes from the bundled original sources; optional regeneration needs Python, Pillow and Poppler's pdftotext. It is not required to build the app.

The supplied handbook has ambiguous/outdated statements (e.g. exam percentages, numerical speed limits, terminology, horn signals, lane-code table and a contradictory overtaking statement). The original document is retained for reference. Curated lessons flag these statements for instructor review, avoiding unsupported test questions about them. Sign meanings follow the legend and ambiguous sign applications are flagged. No claim is made that the source or this app reflects all current Kenyan road law. The 80% threshold and exam settings are practice targets, not official examination requirements.

## Architecture

```
src/data/chapters.ts          curated units, learning objectives, lessons and theory seeds
src/data/sourceText.json     original extracted unit text
src/data/trafficSigns.json   chart sign data and individual asset paths
src/data/questions.ts        source-linked questions, shuffle
src/data/achievements.ts     achievement definitions
src/storage.ts               versioned data, import validation, scoring and adaptation
src/components/              learner pages, assessment player and reusable UI
src/components/ui/           reusable shadcn-style primitives / Radix Slot
src/styles.css               responsive original identity and light/dark theme
public/assets/               all bundled learning material and image crops
public/manifest.webmanifest  PWA metadata
scripts/precache.mjs         versioned static asset cache generator
scripts/check.mjs            reproducible verification checks
```

The app uses React, TypeScript, Vite, Tailwind CSS, reusable shadcn-style UI primitives, Framer Motion and Lucide icons. There are no API requests, remote fonts, external images, server logic, databases or server authentication. Git/site hosting is only static file delivery.

## Local learner data

The browser stores a versioned JSON record at `roadwise:learner:v1`. Profile, current lesson, completed units, question history, sign bookmarks, XP, daily streak, exam preferences, results, achievements and theme are local. Each checked practice answer is saved immediately; exam answers are scored and committed when an exam is submitted or expires. Unfinished quiz sessions are not restored after a refresh, but already-checked answers remain saved.

Export/import a portable JSON file under **Profile → Data & backups**. A validated import or reset saves a previous backup first. Profile names, photos and preferences do not leave the device. Storage can be cleared by the browser, and clearing site data can delete both progress and previous backups; download a backup regularly. No automatic cross-device sync.

## Sound feedback

Sound is enabled by default. Short original tones are synthesized locally using the Web Audio API for correct and incorrect checked answers, completing lessons, quiz and exam results, and daily challenge rewards. Use the speaker icon in the learning header or **Profile → Sound effects** to mute or unmute; the preference is saved with local progress and migrated from older backups. Mock exams remain silent until results to avoid revealing correct answers. No audio downloads or internet access are needed. Browsers require a user gesture before playing sound; RoadWise primes audio when opening a quiz.

## Learning behavior

- Complete both lessons in a unit, then pass its assessment with at least 80% to unlock the next unit. Lessons remain available for review.
- Correct answers grant 10 XP; first lesson completion grants 30 XP; first unit pass grants 80 XP; passed mock exams grant 50 XP. Daily challenges grant 25 XP each; a timed sign challenge score of 80% or more grants 30 bonus XP. Levels are calculated per 250 XP.
- The adaptive algorithm ranks missed and due questions above consistently correct questions, which have increasingly delayed review dates. New questions remain eligible. This is a simple transparent spaced-repetition heuristic, not a trained model.
- Mock exams offer configurable time/count/pool, navigation, flags, auto-submit, and detailed review. Unanswered exam questions count as incorrect.
- Sign games include learn, practice, timed challenge with optional three lives, category, and mistakes review.
