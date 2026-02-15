import { Outlet, ScrollRestoration } from 'react-router-dom';
import { AuthProvider } from '@/shared/providers/AuthProvider';
import { AnalyticsProvider } from '@/shared/providers/AnalyticsProvider';
import { ConfigProvider } from '@/shared/providers/ConfigProvider';

import { ModalProvider } from '@/shared/providers/ModalProvider';

export function Root() {
  return (
    <AuthProvider>
      <AnalyticsProvider>
        <ConfigProvider>
          <ModalProvider>
            <ScrollRestoration />
            <Outlet />
          </ModalProvider>
        </ConfigProvider>
      </AnalyticsProvider>
    </AuthProvider>
  );
}
