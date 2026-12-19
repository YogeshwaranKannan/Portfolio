# Yogeshwaran K – Portfolio

React 18 + Vite + TypeScript + Tailwind · GSAP (ScrollTrigger) + Lenis · Framer Motion · React Three Fiber (hero only).

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Customize
All copy lives in `src/data/content.ts` (profile, metrics, experience, projects, skills, education).

| Placeholder | Where |
|---|---|
| Profile photo | add `public/placeholder-profile.jpg` (or change `profile.photo`) |
| Project screenshots/videos | add images to `public/`, set each project's `media` |
| Resume PDF | add `public/resume.pdf` |
| Contact form | `profile.formEndpoint` → your Formspree URL (https://formspree.io) |
| SEO | replace `YOUR-SITE.netlify.app` in `index.html`, `public/robots.txt`, `public/sitemap.xml`; add `public/og-image.png` (1200×630) |

Colors are CSS variables in `src/index.css` (`--accent`, `--violet`, `--bg`, `--fg`). Switch the accent from lime to cyan by changing `--accent` (e.g. `#22d3ee`).

## Structure
- `components/SmoothScroll` Lenis ↔ GSAP · `Cursor` · `Nav` (+ `PageTransition` curtain) · `Preloader` · `ThemeToggle`
- `Hero` + `HeroScene` (lazy 3D) · `About` · `Experience` · `Projects` (pinned horizontal) · `Skills` · `Education` · `Contact`

## Motion, accessibility and performance behaviour
- `prefers-reduced-motion`: no smooth scroll, no 3D, no cursor effects, no scroll-scrubbed animation; simple fades only.
- Touch and low-power devices: no custom cursor, CSS orb instead of 3D, repel effect off.
- Under 768px the project gallery stacks vertically instead of pinning.
- The 3D scene is code-split, pauses off-screen, and caps pixel ratio at 1.5.
- Menu traps focus (background is `inert`), skip link, visible focus rings, decorative marquees are `aria-hidden`.

## Measure it
Run `npm run build && npm run preview`, then Lighthouse in Chrome DevTools (Incognito, mobile + desktop). Targets: Performance 90+, Accessibility 95+, SEO 100. Test on a real phone as well: the 3D scene and pinned scroll are the heaviest parts.

## Deploy to Netlify
1. Push the project to GitHub.
2. Netlify → Add new site → Import from Git.
3. Build command `npm run build`, publish directory `dist` (already in `netlify.toml`, which also contains the SPA redirect).
4. Update the placeholder URLs listed above, then redeploy.
