import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import '@/app/styles/index.css';
import '@/app/i18n';
import App from '@/app/App';
import { initPerformanceMonitoring } from '@/shared/lib/performance';

initPerformanceMonitoring();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
