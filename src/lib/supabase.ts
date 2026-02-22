/**
 * Lazy Supabase client singleton.
 * `@supabase/supabase-js` (164 KB) is loaded on first call, NOT on app startup.
 * This keeps the library out of the initial JS bundle / modulepreload.
 */

import type { SupabaseClient } from '@supabase/supabase-js';

let _client: SupabaseClient | null = null;
let _promise: Promise<SupabaseClient> | null = null;

export async function getSupabase(): Promise<SupabaseClient> {
  if (_client) return _client;
  if (_promise) return _promise;

  _promise = (async () => {
    const { createClient } = await import('@supabase/supabase-js');

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
    const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      console.error(
        'CRITICAL: Supabase URL or Anon Key is missing in environment variables. Data fetching will fail.',
      );
    }

    _client = createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
      global: {
        headers: { 'x-application-name': 'chem-trading-web' },
        fetch: (url, options) => {
          const urlStr = url.toString();
          // Intercept placeholder URLs to prevent browser ERR_NAME_NOT_RESOLVED
          if (urlStr.includes('placeholder.supabase.co') || urlStr.includes('your-project.supabase.co')) {
            return Promise.resolve(new Response(JSON.stringify([]), {
              status: 200,
              headers: { 'Content-Type': 'application/json' }
            }));
          }
          return fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
        },
      },
    });

    return _client;
  })();

  return _promise;
}

/**
 * @deprecated — use `getSupabase()` for lazy loading.
 * Kept for backward compatibility with components that already import `supabase`.
 * This re-export triggers eager loading of `@supabase/supabase-js`.
 */
export { getSupabase as supabaseLoader };
