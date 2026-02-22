import { useEffect, useState } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

import { AuthContext } from './AuthContext';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const initAuth = () => {
      const runInit = async () => {
        if (cancelled) return;
        const supabase = await getSupabase();

        // Get initial session
        const { data: { session } } = await supabase.auth.getSession();
        if (!cancelled) {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);
        }

        // Listen for changes
        const {
          data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
          setSession(session);
          setUser(session?.user ?? null);
          setLoading(false);
        });

        if (cancelled) subscription.unsubscribe();
        else {
          (window as any).__authSub = subscription;
        }
      };

      const timer = setTimeout(runInit, 500);
      (window as any).__authTimer = timer;
    };

    if (document.readyState === 'complete') {
      initAuth();
    } else {
      window.addEventListener('load', initAuth, { once: true });
    }

    return () => {
      cancelled = true;
      (window as any).__authSub?.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    const supabase = await getSupabase();
    await supabase.auth.signOut();
  };

  // We no longer block render here so the public site paints instantly.
  // Instead, individual components (like AdminLayout or Home) handle the loading state.

  return (
    <AuthContext.Provider value={{ user, session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
