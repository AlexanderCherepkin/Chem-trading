# 📤 Project Submission & Deployment Guide

This document outlines the steps to prepare, verify, and submit the **Chem Trading Web** project.

## 📋 Pre-Submission Checklist

Before submitting or deploying, ensure the codebase is clean and stable.

1.  **Type Check**: Ensure there are no TypeScript errors.

    ```bash
    npm run type-check
    ```

    _Output should be empty if successful._

2.  **Linting**: verification of code style and potential errors.

    ```bash
    npm run lint
    ```

    _Fix any reported errors before proceeding._

3.  **Clean Dependencies**: (Optional) Remove `node_modules` and reinstall to ensure lockfile consistency.
    ```bash
    rm -rf node_modules
    npm install
    ```

## 🏗 Building for Production

Generate the optimized static assets.

```bash
npm run build
```

**Expected Output:**

- A `dist/` folder is created.
- The console shows file sizes and chunk information.
- `scripts/generate-sitemap.js` runs automatically (via `postbuild` script) to generate `sitemap.xml`.

## 🔍 Verification (Preview)

Test the production build locally to ensure everything works as expected (routing, assets, API calls).

```bash
npm run preview
```

Open the provided local URL (usually `http://localhost:4173`) and click through the application.

## 🚀 Deployment

### Option 1: Vercel (Recommended)

1.  Install Vercel CLI: `npm i -g vercel` (or use the web dashboard).
2.  Run `vercel` in the project root.
3.  Follow the prompts. The `vercel.json` configuration will handle routing.

### Option 2: Netlify

1.  Connect your GitHub repository to Netlify.
2.  Build command: `npm run build`
3.  Publish directory: `dist`
4.  The included `netlify.toml` handles redirects for SPA routing.

## 📦 Deliverables for Handover

When submitting the project archive or repository, ensure it contains:

- `src/` - Source code.
- `public/` - Static assets.
- `package.json` & `package-lock.json` - Dependency definitions.
- `README.md` - Documentation.
- `tsconfig.*.json` - TypeScript configuration.
- `vite.config.ts` - Build configuration.
- `.env.example` - Template for environment variables.

> **Note:** Do NOT include `node_modules/` or `.env` (secrets) in the submitted archive.

---

**Result**: A production-ready, highly performant web application ready for grading or deployment.
