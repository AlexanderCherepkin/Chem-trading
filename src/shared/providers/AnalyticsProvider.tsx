import { useEffect, type ReactNode } from 'react';
import ReactGA from 'react-ga4';
import { useLocation } from 'react-router-dom';
import { AnalyticsContext } from './AnalyticsContext';

interface AnalyticsProviderProps {
  children: ReactNode;
}

export const AnalyticsProvider = ({ children }: AnalyticsProviderProps) => {
  const location = useLocation();

  useEffect(() => {
    // Use a random placeholder if not defined, to prevent dev console warnings
    const measurementId = import.meta.env.VITE_GA_ID || 'G-RANDOM12345';

    if (measurementId) {
      ReactGA.initialize(measurementId);
    }
  }, []);

  useEffect(() => {
    // Track pageview on location change
    const measurementId = import.meta.env.VITE_GA_ID;
    if (measurementId) {
      ReactGA.send({ hitType: 'pageview', page: location.pathname + location.search });
    }
  }, [location]);

  const trackEvent = (category: string, action: string, label?: string) => {
    const measurementId = import.meta.env.VITE_GA_ID;
    if (measurementId) {
      ReactGA.event({
        category,
        action,
        label,
      });
    } else {
      console.log('Analytics Event:', { category, action, label });
    }
  };

  return <AnalyticsContext.Provider value={{ trackEvent }}>{children}</AnalyticsContext.Provider>;
};
