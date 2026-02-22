# Chem Trading Website Tasks

## Phase 1: MVP & Deployment (Completed)

- [x] Initial setup
- [x] Fill text/content for all pages
- [x] Update components to use keys
- [x] Fine-tune Supply Chain Animation
- [x] Connect Contact Form
- [x] Create deployment configs (netlify.toml, vercel.json)
- [x] Codebase Verification & Cleanup
  - [x] Run Linting (ESLint)
  - [x] Run Type Check & Build
- [x] Deploy to Vercel/Netlify for live preview
  - [x] Confirm successful build
  - [x] Check live URL

## Phase 2: Polish & Optimization (Completed)

- [x] **SEO & Metadata**
  - [x] Add `robots.txt` & `sitemap.xml`
  - [x] Add OpenGraph tags for social sharing
  - [x] Optimize Meta Titles & Descriptions
- [x] **Mobile Experience**
  - [x] Verify Supply Chain animation on small screens
  - [x] Check touch targets and navigation
- [x] **Performance**
  - [x] Run Lighthouse Audit (Pre-verification check)
  - [x] Image optimization (Verified minimal usage)
- [x] **Analytics**
  - [x] Connect Google Analytics / Yandex Metrica (Placeholders added)

### Phase 8: Performance Push (87 to 90+)
- [x] Fix 1: Defer Supabase Auth & Implement Skeleton UI
  - [x] Remove blocking `Loading` from `AuthProvider`.
  - [x] Add protected `loading` check in `AdminLayout` and `Login`.
  - [x] Implement conditional `Skeleton` in `Home.tsx` based on `localStorage` to prevent CLS.
- [x] Fix 2: Replace `framer-motion` in Hero with CSS
  - [x] Convert Hero image slider to CSS `@keyframes` with `transition-delay` trick.
  - [x] Add hardware acceleration (`translateZ(0)`, `backface-visibility`).
  - [x] Remove unused `framer-motion` imports from `Home.tsx` to save JS bundle size.
- [x] Fix 3: Inline Critical CSS
  - [x] Create `critical-css.js` postbuild script using `critters`.
  - [x] Update `package.json` to automatically run inline extraction after Vite build.
- [x] Final Verification: Run Lighthouse audit on the new production build.

### Phase 9: Lighthouse 71 to 90+ (Final Mobile Push)
- [ ] Analyze Lighthouse report (LCP 6.6s, FCP 2.6s).
- [ ] Investigate "Improve image delivery" (315 KB savings).
- [ ] Investigate "Reduce unused JS" (111 KB savings).
- [ ] Investigate "Render blocking requests" & "Minimize main-thread work".
- [ ] Implement non-destructive optimizations.
