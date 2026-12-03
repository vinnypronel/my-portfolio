# Vincent Pronel · Portfolio

Vincent Pronel’s portfolio for software engineering, freelance client work, research, and hobbies.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · GSAP (ScrollTrigger) · Lenis · Geist

## Run it

```bash
npm ci
npm run dev
```

Deploys to Vercel with zero extra config (`npm run build` locally to verify).

## Where things live

| Thing | File |
|---|---|
| All project content, images, walkthrough clips | `data/projects.ts` |
| Research narratives | `data/research.ts` |
| Service tracks on the home page | `data/tracks.ts` |
| Skills | `data/skills.ts` |
| Brand, email, socials, domain, client marquee, resume path | `data/site.ts` |
| Design tokens (colors, fonts, motion) | `app/globals.css` (`@theme` block) |
| Above-the-fold entrances and route fades | `app/globals.css`, `components/Reveal.tsx`, `components/RouteTransition.tsx` |
| Hobbies, audio previews, and full-track links | `app/hobbies/page.tsx`, `components/hobbies/RecordPlayer.tsx` |

## Layout and motion

- The mobile menu is a full-screen takeover under a fixed header: three-bar icon morphs into an X, links stagger up, body and html scroll lock, Escape and route changes close it, hidden links leave the tab order, short viewports compact the type.
- Every top-level section of a page is a stacked card: it pins when its bottom reaches the screen bottom and the next section slides over it with rounded corners. Keep sections as direct children of `<main>`, give nothing an `overflow: hidden` ancestor, and add `data-stack-skip` to opt one element out or `data-stack="off"` on `<main>` to opt a page out.
- Internal navigation fades `<main>` out over 180ms with a 2px accent line, then the new page fades in. Header and footer stay put. Reduced motion skips it.
- The native scrollbar is replaced by a slim auto-hiding thumb once JS mounts; drag and keyboard work on it.
- Framer components never read `prefers-reduced-motion` during render (hydration mismatch); use `useReducedMotionSafe` from `lib/`, and `MotionConfig reducedMotion="user"` handles the rest.

## Video

Shared video components live in `components/video/`.

| Component | Used for | Loading |
|---|---|---|
| `AmbientVideo` | In-view loops and walkthroughs | Attaches nearby, plays in view, and pauses outside the viewport. Supports eager source loading and manual playback. |
| `ScrubVideo` | Scroll-linked walkthroughs | ScrollTrigger drives `currentTime` on an all-intra encode. |

The shared video components render posters under `prefers-reduced-motion`.

### Sources and processing

Source clips live in `Video Backgrounds/` (not served, see `.vercelignore`):

- six Gemini loops in the root, graded into the dark palette (topo inverted, ink inverted and hue-shifted to cyan, silks hue-shifted)
- project walkthrough recordings in `Video Backgrounds/projects/`

`scripts/process-videos.ps1` builds everything in `public/video/` from the Gemini loops (crop out the baked-in watermark, grade, 9s crossfade loop, H.264, WebP poster). Requires `ffmpeg` on PATH:

```bash
powershell -File scripts/process-videos.ps1
```

Project walkthroughs are encoded by hand with the letterbox cropped off, at two sizes (1280 for heroes, 800 for cards), silent, `-g 60`, faststart. Example:

```bash
ffmpeg -i "Video Backgrounds/projects/clip.mp4" -an -vf "crop=1920:864:0:108,scale=1280:576,fps=30,format=yuv420p" -c:v libx264 -crf 27 -preset slow -g 60 -movflags +faststart public/video/project-<slug>.mp4
```

Then set `video`, `videoSmall`, and `videoPoster` on the project in `data/projects.ts`.

## Contact delivery

Verify a sender domain in Resend and set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` in Vercel. For local use, copy the variable names from `.env.example` to `.env.local`. When delivery is unavailable, the form keeps the message and offers a prefilled email draft.

## Updating the resume

Replace the matching PDF in `public/resume/`. If a filename changes, update its entry in `site.resumes` in `data/site.ts`. Update `site.resumePath` and `site.resumeDownloadName` when the default PDF filename changes.
