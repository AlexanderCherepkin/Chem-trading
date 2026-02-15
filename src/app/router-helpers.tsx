import { Suspense, lazy } from 'react';
import { Outlet } from 'react-router-dom';
import Loading from '@/shared/ui/Loading';

// Helper to wrap lazy components
export const Loadable = ({ Component }: { Component: React.ComponentType }) => (
  <Suspense fallback={<Loading />}>
    <Component />
  </Suspense>
);

export function OutletWrapper() {
  return <Outlet />;
}

// Admin Pages Layout
export const AdminLayout = lazy(() => import('./layouts/AdminLayout'));
