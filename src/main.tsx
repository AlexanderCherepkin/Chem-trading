import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import '@/app/styles/index.css';
import '@/app/i18n';
import App from '@/app/App';
import { initPerformanceMonitoring } from '@/shared/lib/performance';

// Inject dynamic preconnects early in the application lifecycle
const injectResourceHints = () => {
  const hints = [];
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;

  if (supabaseUrl) {
    // Determine the origin of the Supabase API
    try {
      const url = new URL(supabaseUrl);
      const origin = url.origin;
      hints.push(
        { rel: 'preconnect', href: origin, crossOrigin: 'anonymous' },
        { rel: 'dns-prefetch', href: origin }
      );
    } catch (e) {
      console.warn('Invalid Supabase URL for preconnect hints');
    }
  }

  // Add other generic external API domains here if needed
  hints.push(
    { rel: 'dns-prefetch', href: 'https://images.unsplash.com' }
  );

  hints.forEach(hint => {
    const link = document.createElement('link');
    Object.entries(hint).forEach(([key, value]) => {
      link.setAttribute(key, value);
    });
    document.head.appendChild(link);
  });
};

injectResourceHints();
initPerformanceMonitoring();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
