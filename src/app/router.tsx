import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';
import Layout from '@/shared/ui/layout/Layout';
import { Root } from './Root';
import { Loadable } from './router-helpers';

// Lazy load pages
const Home = lazy(() => import('../pages/Home'));
const About = lazy(() => import('../pages/About'));
const Activities = lazy(() => import('../pages/Activities'));
const Products = lazy(() => import('../pages/Products'));
const Geography = lazy(() => import('../pages/Geography'));
const News = lazy(() => import('../pages/News'));
const Contact = lazy(() => import('../pages/Contact'));
const DealsArchive = lazy(() => import('../pages/DealsArchive'));
const KnowledgeBase = lazy(() => import('../pages/KnowledgeBase'));
const DAOGovernance = lazy(() => import('../pages/DAOGovernance'));

// Admin Pages
const Login = lazy(() => import('../pages/admin/Login'));
const Dashboard = lazy(() => import('../pages/admin/Dashboard'));
const AdminProducts = lazy(() => import('../pages/admin/Products'));
const Requests = lazy(() => import('../pages/admin/Requests'));
const AdminNews = lazy(() => import('../pages/admin/News'));
const Settings = lazy(() => import('../pages/admin/Settings'));

// Admin Layout
const AdminLayout = lazy(() => import('./layouts/AdminLayout'));

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      {
        path: '/',
        element: <Layout />,
        children: [
          { index: true, element: <Loadable Component={Home} /> },
          { path: 'about', element: <Loadable Component={About} /> },
          { path: 'activities', element: <Loadable Component={Activities} /> },
          { path: 'products', element: <Loadable Component={Products} /> },
          { path: 'geography', element: <Loadable Component={Geography} /> },
          { path: 'news', element: <Loadable Component={News} /> },
          { path: 'archive', element: <Loadable Component={DealsArchive} /> },
          { path: 'contact', element: <Loadable Component={Contact} /> },
          { path: 'knowledge', element: <Loadable Component={KnowledgeBase} /> },
          { path: 'governance', element: <Loadable Component={DAOGovernance} /> },
        ],
      },
      {
        path: '/admin/login',
        element: <Loadable Component={Login} />,
      },
      {
        path: '/admin',
        element: <Loadable Component={AdminLayout} />,
        children: [
          { index: true, element: <Loadable Component={Dashboard} /> },
          { path: 'products', element: <Loadable Component={AdminProducts} /> },
          { path: 'requests', element: <Loadable Component={Requests} /> },
          { path: 'news', element: <Loadable Component={AdminNews} /> },
          { path: 'settings', element: <Loadable Component={Settings} /> },
        ],
      },
    ],
  },
]);
