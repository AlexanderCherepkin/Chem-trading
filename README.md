# Chem Trading Web 🧪

A modern, high-performance web platform for chemical trading, built with the latest web technologies.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css&logoColor=white)

## 🚀 Features

- **Modern UI/UX**: Built with **React 19** and **Tailwind CSS** for a responsive and accessible interface.
- **Type Safety**: Fully typed codebase using **TypeScript** for reliability and maintainability.
- **Internationalization (i18n)**: Multi-language support powered by `i18next` and `react-i18next`.
- **Interactive Maps**: Integrated **Leaflet** maps for location-based features.
- **Robust Forms**: Form validation and handling using **React Hook Form** and **Zod**.
- **Smooth Animations**: Enhanced user experience with `framer-motion`.
- **SEO Optimized**: Meta tag management with `react-helmet-async` and sitemap generation.
- **Analytics**: Google Analytics 4 integration via `react-ga4`.

## 🛠 Tech Stack

- **Core**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), `clsx`, `tailwind-merge`
- **State & Routing**: [React Router v7](https://reactrouter.com/)
- **Utilities**: `lucide-react` (Icons), `date-fns` (if used), `axios` (if used)
- **Linting**: ESLint, Prettier

## 📦 Installation

Ensure you have Node.js (v20+ recommended) installed.

```bash
# Clone the repository
git clone https://github.com/your-username/chem-trading-web.git

# Navigate to the project directory
cd chem-trading-web

# Install dependencies
npm install
```

## 💻 Development

Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗 Build & Production

To create a production-ready build:

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

To preview the production build locally:

```bash
npm run preview
```

## ✅ Code Quality

Run linter to check for code quality issues:

```bash
npm run lint
```

Run type checking:

```bash
npm run type-check
```

Run format check:

```bash
npm run format
```

Run E2E tests:

```bash
npm run test:e2e
```

## 📂 Project Structure

```
chem-trading-web/
├── public/              # Static assets (favicons, robots.txt)
├── src/
│   ├── components/      # Reusable UI components
│   ├── hooks/           # Custom React hooks
│   ├── pages/           # Application pages/routes
│   ├── locales/         # i18n translation files
│   ├── utils/           # Helper functions & constants
│   ├── App.tsx          # Main application component
│   └── main.tsx         # Entry point
├── scripts/             # Build scripts (e.g., sitemap generation)
├── .env                 # Environment variables
├── package.json         # Project dependencies & scripts
└── vite.config.ts       # Vite configuration
```

## 🔑 Environment Variables

To run this project, you will need to add the following environment variables to your `.env` file (see `.env.example`):

| Variable                   | Description                            |
| :------------------------- | :------------------------------------- |
| `VITE_SUPABASE_URL`        | Your Supabase Project URL              |
| `VITE_SUPABASE_ANON_KEY`   | Your Supabase Anonymous API Key        |
| `VITE_EMAILJS_SERVICE_ID`  | EmailJS Service ID (for Contact Form)  |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS Template ID (for Contact Form) |
| `VITE_EMAILJS_PUBLIC_KEY`  | EmailJS Public Key                     |
| `VITE_GA_ID`               | Google Analytics 4 Measurement ID      |

## 🌍 Deployment

This project is ready for deployment on modern platforms:

- **Vercel**: `vercel.json` included.
- **Netlify**: `netlify.toml` included.

Simply connect your repository to Vercel or Netlify, and it will automatically detect the Vite settings.

---

Made with ❤️ by the Chem Trading Team.
