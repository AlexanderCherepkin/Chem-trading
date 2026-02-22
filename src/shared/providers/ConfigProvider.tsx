import { useState, useEffect, useCallback, type ReactNode } from 'react';
import { getSupabase } from '@/lib/supabase';
import { ConfigContext, type SiteConfig } from './ConfigContext';

interface ConfigProviderProps {
  children: ReactNode;
}

export function ConfigProvider({ children }: ConfigProviderProps) {
  const [config, setConfig] = useState<SiteConfig>({});
  const [loading, setLoading] = useState(true);

  const fetchConfig = useCallback(async () => {
    try {
      const supabase = await getSupabase();
      const { data, error } = await supabase.from('site_settings').select('key, value');

      if (error) throw error;

      const configMap: SiteConfig = {};
      data?.forEach((setting) => {
        configMap[setting.key] = setting.value;
      });

      setConfig(configMap);
    } catch (err) {
      console.error('Error fetching site config:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // Run after the initial rendering to avoid blocking LCP and creating critical request chains
    const scheduleFetch = () => {
      const timer = setTimeout(fetchConfig, 1000);
      (window as any).__configTimer = timer;
    };

    if (document.readyState === 'complete') {
      scheduleFetch();
    } else {
      window.addEventListener('load', scheduleFetch, { once: true });
    }

    return () => clearTimeout((window as any).__configTimer);
  }, [fetchConfig]);

  return (
    <ConfigContext.Provider value={{ config, loading, refreshConfig: fetchConfig }}>
      {children}
    </ConfigContext.Provider>
  );
}
