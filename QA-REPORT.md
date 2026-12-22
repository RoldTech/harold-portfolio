# Production readiness report: Harold portfolio
Audit date: 2026-12-22. Stack: React 19 + TypeScript + Tailwind 3 + Vite 8 (static site, no backend, no env vars).

## Verdict: READY WITH MINOR ISSUES
No unresolved critical or high-severity code defects. Three items below still need *your* action before you announce the site (section F). Nothing was deployed.

## A. Executive summary
The app was already stable (build passes, no runtime errors, 0 dependency advisories in production deps). The audit found and fixed gaps in deployment hardening (no security headers/CSP, no .gitignore, no 404 handling, no robots.txt, sub-12px text, stale README, no automated tests). All fixes were re-tested.

## B. QA results
| Suite | Executed | Passed | Failed |
|---|---|---|---|
| Vitest (data integrity, router, security/deploy config) | 23 | 23 | 0 |
| Playwright e2e (Chromium) | 47 | 47 | 0 |
| **Total** | **70** | **70** | **0** |

E2E covers: clean load with no console errors/CSP violations; all sections present; security headers; CSP enforcement (injected inline + remote script are blocked); sidebar scroll-spy for all 7 sections; mobile menu; theme switch + persistence after reload; skip link + visible focus; resume link serves a real PDF; every external link is https + `target=_blank` + `noopener`; Resources page (8 categories, search, empty state, clear, category filter, filter + search, active category, refresh, back to home); 404 (in-app hash route and real HTTP 404 page); robots.txt; no horizontal overflow at 1920/1440/1366/1024/768/390/375px on `/`, `/#/resources` and `/#/missing`; axe (WCAG 2.x A/AA + 2.2 AA + best-practice) in Dark/Night/Light on all three routes.

During development 3 test failures occurred. All were defects in the tests, not in the app: an ambiguous button locator, a race where Tab was pressed before React had rendered (test now waits), and a wrong expected count (an SPF search also matches the DKIM Validator description). They were fixed in the tests; no assertions were weakened. Full suite was run twice back-to-back after the fixes.

Not executed / blocked: see section F.

## C. Security findings
| # | Severity | Finding | Status |
|---|---|---|---|
| 1 | Medium | No CSP or security headers | Fixed: `public/_headers` (Netlify, Cloudflare Pages) and `vercel.json`: CSP (`default-src 'self'`, hashed inline theme script, `object-src 'none'`, `frame-ancestors 'none'`, `form-action 'none'`, `base-uri 'self'`), nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP, HSTS, immutable caching for `/assets`. Verified in a real browser against a server that applies those exact headers; a unit test checks the script hash matches. |
| 2 | Medium | Public resume PDF contains a phone number and the CentralSOC read-only demo login (`public/`) | **Open, your decision.** Not modified. Anyone can download it. See F1. |
| 3 | Low | No `.gitignore` (risk of committing node_modules/.env) | Fixed |
| 4 | Low | Dev dependency chain (Vitest 3) had 2 critical + 1 moderate advisories | Fixed: Vitest 5.1.2. `npm audit` = 0 vulnerabilities (prod and dev) |
| 5 | Info | `style-src 'unsafe-inline'` is required for React inline styles | Accepted. Scripts have no `unsafe-inline`/`unsafe-eval`. |

Verified in code: no `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`, `document.write`; no `fetch`/XHR (no network calls at all); no forms (contact is `mailto:`), so CSRF/injection/insecure-form items do not apply; the only storage is `localStorage('theme')` restricted to 3 known values; all external links use `rel="noopener noreferrer"`; no secrets, tokens or `.env` files in the source tree.
Remaining risk: GitHub Pages cannot set headers, so CSP would not apply there. HSTS only takes effect over HTTPS (the recommended hosts provide it).

## D. Performance results (Lighthouse 12, local server with gzip, simulated throttling)
| | Perf | A11y | Best practices | SEO |
|---|---|---|---|---|
| Before, mobile | 99 | 100 | 96 | 92 |
| **After, mobile** | **99** | **100** | **100** | **100** |
| Before, desktop | 100 | 100 | 100 | 92 |
| **After, desktop** | **100** | **100** | **100** | **100** |

Mobile: FCP 1.4 s, LCP 1.7 s, TBT ≈ 90 ms, CLS 0.013. Transfer ≈ 285 KB (JS 90 KB gzip, CSS 6 KB gzip, portrait 130 KB, 4 cert badges 112 KB total). Without compression the mobile score drops to 94, so keep gzip/brotli on (default on the recommended hosts). Improvements made: robots.txt (SEO), text ≥12px (Lighthouse "legible font sizes" had 50% legible on mobile), CSP-compatible hashed theme script (no flash of wrong theme). Real-world numbers on your host will differ from these lab numbers.

## E. Deployment checklist
- [x] Production build succeeds (`npm run build`, TypeScript strict, 0 errors)
- [x] No console errors, no 4xx/5xx, no missing assets (tested)
- [x] No env vars needed; documented in README
- [x] `.gitignore`, README (setup, tests, deploy, security headers), `engines.node >= 20`
- [x] robots.txt, 404.html, favicon, title/description/Open Graph/JSON-LD
- [x] Security headers + CSP verified in browser
- [ ] Domain: add canonical, absolute og:image/og:url, sitemap.xml (needs your domain)
- [ ] HTTPS: enable on the host (automatic on Cloudflare Pages/Netlify/Vercel)
- [ ] Post-deploy smoke test on the real URL (open `/`, `/#/resources`, `/nope`, download the resume, check headers with securityheaders.com)

## F. Remaining issues (need your attention)
1. **Resume PDF exposure (Medium).** It is publicly downloadable and includes your phone number and the CentralSOC demo credentials. Decide whether to publish a version without them (or rotate the demo password).
2. **External links not live-checked.** The sandbox blocks outside sites, so the 56 resource links and your Credly/LinkedIn/GitHub links were validated for format/safety only. Click through them once. The Resources URLs are official domains, but sites do change addresses.
3. **Domain-dependent SEO.** Canonical URL, absolute `og:image`/`og:url`, sitemap.xml. The Resources page uses a hash route (`/#/resources`), which search engines treat as the same page as `/`; it works everywhere without server rules but will not appear as its own search result.
4. Fonts are not self-hosted (Inter / JetBrains Mono are used only if installed, otherwise system fonts), so typography varies slightly per OS. Low impact; can be self-hosted later.
5. Only Chromium was tested. Firefox, Safari/iOS, real phones and a screen reader (NVDA/VoiceOver) were not tested; automated axe checks pass.
6. The single-file preview (`dist-single`) is not CSP-compatible by design; use `dist/` for production.
