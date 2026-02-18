import { Outlet } from 'react-router-dom';
import { AuthProvider } from '@/shared/providers/AuthProvider';
import { AnalyticsProvider } from '@/shared/providers/AnalyticsProvider';
import { ConfigProvider } from '@/shared/providers/ConfigProvider';
import { ModalProvider } from '@/shared/providers/ModalProvider';
import ScrollToTop from '@/shared/ui/layout/ScrollToTop';

export function Root() {
  return (
    <AuthProvider>
      <AnalyticsProvider>
        <ConfigProvider>
          <ModalProvider>
            <ScrollToTop />
            <Outlet />
          </ModalProvider>
        </ConfigProvider>
      </AnalyticsProvider>
    </AuthProvider>
  );
}
