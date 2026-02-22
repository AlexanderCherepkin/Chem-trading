import { Outlet, Navigate, Link } from 'react-router-dom';
import { useAuth } from '@/shared/providers/AuthContext';
import Loading from '@/shared/ui/Loading';
import {
  LogOut,
  LayoutDashboard,
  Package,
  MessageSquare,
  Newspaper,
  Settings as SettingsIcon,
} from 'lucide-react';

export default function AdminLayout() {
  const { user, signOut, loading } = useAuth();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return <Navigate to='/admin/login' replace />;
  }

  return (
    <div className='flex h-screen bg-gray-900 text-white font-sans'>
      {/* Sidebar */}
      <aside className='w-64 bg-gray-800 border-r border-gray-700 flex flex-col'>
        <div className='p-6 border-b border-gray-700'>
          <h1 className='text-xl font-bold text-neon-green'>Admin Panel</h1>
        </div>

        <nav className='flex-1 p-4 space-y-2'>
          <Link
            to='/admin'
            className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors'
          >
            <LayoutDashboard size={20} className='text-neon-green' />
            <span>Dashboard</span>
          </Link>
          <Link
            to='/admin/news'
            className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors'
          >
            <Newspaper size={20} className='text-neon-green' />
            <span>News</span>
          </Link>
          <Link
            to='/admin/products'
            className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors'
          >
            <Package size={20} className='text-neon-green' />
            <span>Products</span>
          </Link>
          <Link
            to='/admin/requests'
            className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors'
          >
            <MessageSquare size={20} className='text-neon-green' />
            <span>Requests</span>
          </Link>
          <Link
            to='/admin/settings'
            className='flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors'
          >
            <SettingsIcon size={20} className='text-neon-green' />
            <span>Settings</span>
          </Link>
        </nav>

        <div className='p-4 border-t border-gray-700'>
          <button
            onClick={signOut}
            className='flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-red-400 hover:bg-gray-700/50 transition-colors'
          >
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
          <div className='mt-4 px-4 text-xs text-gray-500 truncate'>{user.email}</div>
        </div>
      </aside>

      {/* Main Content */}
      <main className='flex-1 overflow-auto bg-gray-900 p-8'>
        <Outlet />
      </main>
    </div>
  );
}
