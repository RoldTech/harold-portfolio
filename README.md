# Harold — Cybersecurity Portfolio

React 19 + TypeScript + Tailwind CSS 3 + lucide-react, bundled with Vite. Sidebar layout, three themes (Light / Dark / Night), an animated ASCII/pixel canvas background and a pixel-halftone portrait. No backend, no API keys, no environment variables.

## Requirements
Node.js 20 or newer (tested on 22+). On Windows PowerShell, if `npm` is blocked by the execution policy run once:
`Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`

## Run
```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```
Pages: `/` (home) and `/#/resources` (Cybersecurity Resources). Routing is a tiny hash router (`src/useRoute.ts`), so it works on any static host without rewrite rules. Unknown `#/…` routes show an in-app 404; unknown paths get the static `public/404.html`.

## Edit your content
- `src/data/content.ts`: links (GitHub, LinkedIn, email, resume), certifications, skills, experience, projects, home lab.
- `src/data/resources.ts`: Cybersecurity Resources categories and links (name, one-line description, official URL).
- `src/data/nav.ts`: sidebar entries and section numbers.
- Portrait: `src/assets/portrait/center.webp` (grayscale + transparent cut-out). It is converted to a pixel halftone in the browser per theme. Optional direction variants are described in `src/assets/portrait/README.md`.

## Tests
```bash
npm test               # Vitest: data integrity, router, security-config checks
npx playwright install chromium    # once, if you have no Chrome/Chromium
npm run test:e2e       # builds, serves dist/ WITH production headers, runs Playwright (navigation, search/filter,
                       # 404, security headers + CSP enforcement, responsive overflow 375-1920px, axe accessibility in 3 themes)
npm run audit:deps     # npm audit
```
Set `CHROME_PATH` to use an installed Chrome/Chromium instead of Playwright's download.

## Deploy
The output of `npm run build` is the static folder `dist/`.
- **Cloudflare Pages / Netlify**: build command `npm run build`, publish directory `dist`. `public/_headers` is copied into `dist/` and applies the security headers.
- **Vercel**: framework preset "Vite" (output `dist`). `vercel.json` applies the same headers.
- **GitHub Pages**: works, but it cannot set custom headers, so the CSP/security headers are not applied there.

Always serve over HTTPS and enable gzip/brotli (all of the hosts above do both by default).

### Security headers
`public/_headers` and `vercel.json` set a Content-Security-Policy (scripts only from the site itself plus one hashed inline script that applies the saved theme before first paint), `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy` and HSTS. If you edit the inline `<script>` in `index.html`, its hash changes: run `npm test` and replace the `sha256-…` value in both files with the one the failing test reports (`openssl dgst -sha256 -binary | base64` of the script text).
Do not use `dist-single/` in production: the single-file build inlines its scripts and is only meant for quick previews.

### Before going live
1. Add `<link rel="canonical">`, an absolute `og:image`/`og:url` and a `sitemap.xml` once you know the production domain (search engines need absolute URLs).
2. Open every link on the Resources page and your Credly/LinkedIn/GitHub links once in a browser (they are format-tested, not live-checked).
3. Review the public resume PDF (`public/Harold_Ramirez_Tacastacas_Resume.pdf`): everything inside it is downloadable by anyone (phone number, demo credentials, etc.).

## Structure
- `src/components/Shell.tsx`: sidebar, mobile menu, section scroll-spy, skip link, footer.
- `src/components/Hero.tsx`, `Sections.tsx`, `ResourcesPage.tsx`, `NotFound.tsx`: pages and sections.
- `src/components/HeadTracker.tsx`: portrait (canvas, Floyd-Steinberg halftone, theme-toned).
- `src/components/AsciiBackground.tsx`: fixed canvas background; pauses when the tab is hidden, static for `prefers-reduced-motion`.
- `src/index.css`: theme variables (`:root[data-theme=…]`) and shared styles.
- `scripts/serve-dist.mjs`: static server that applies `public/_headers`; used by the e2e tests.

Optional single-file preview build: `npx vite build -c vite.single.config.ts` → `dist-single/index.html`.
