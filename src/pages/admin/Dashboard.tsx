import { useState, useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';
import { Package, MessageSquare, TrendingUp } from 'lucide-react';
import Loading from '@/shared/ui/Loading';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({
    products: 0,
    requests: 0,
    newRequests: 0,
    news: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const supabase = await getSupabase();
        const [
          { count: productsCount },
          { count: requestsCount },
          { count: newRequestsCount },
          { count: newsCount },
        ] = await Promise.all([
          supabase.from('products').select('*', { count: 'exact', head: true }),
          supabase.from('contact_requests').select('*', { count: 'exact', head: true }),
          supabase
            .from('contact_requests')
            .select('*', { count: 'exact', head: true })
            .eq('status', 'new'),
          supabase.from('news').select('*', { count: 'exact', head: true }),
        ]);

        setStats({
          products: productsCount || 0,
          requests: requestsCount || 0,
          newRequests: newRequestsCount || 0,
          news: newsCount || 0,
        });
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <Loading />;

  const statCards = [
    {
      label: 'Total Products',
      value: stats.products,
      icon: Package,
      color: 'text-neon-green',
      link: '/admin/products',
    },
    {
      label: 'Total News',
      value: stats.news,
      icon: TrendingUp,
      color: 'text-pink-400',
      link: '/admin/news',
    },
    {
      label: 'Total Inquiries',
      value: stats.requests,
      icon: MessageSquare,
      color: 'text-blue-400',
      link: '/admin/requests',
    },
  ];

  return (
    <div className='space-y-8'>
      <h2 className='text-3xl font-bold text-white mb-6'>Dashboard Summary</h2>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {statCards.map((card, i) => (
          <Link
            key={i}
            to={card.link}
            className='bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-gray-500 transition-all group'
          >
            <div className='flex justify-between items-start mb-4'>
              <div className={card.color}>
                <card.icon size={24} />
              </div>
              <span className='text-gray-500 group-hover:text-white transition-colors'>
                <TrendingUp size={16} />
              </span>
            </div>
            <h3 className='text-gray-400 text-sm font-medium'>{card.label}</h3>
            <p className={clsx('text-4xl font-bold mt-2', card.color)}>{card.value}</p>
          </Link>
        ))}
      </div>

      <div className='grid lg:grid-cols-2 gap-8'>
        {/* News Status Card */}
        <div className='bg-gray-800 p-8 rounded-2xl border border-gray-700'>
          <h3 className='text-xl font-bold text-white mb-6 flex items-center gap-2'>
            <TrendingUp size={20} className='text-pink-400' />
            Latest News Status
          </h3>
          <div className='space-y-4'>
            <div className='flex justify-between items-center p-4 bg-gray-900/50 rounded-xl border border-gray-700'>
              <span className='text-gray-400 text-sm'>Total Published</span>
              <span className='text-white font-bold'>{stats.news}</span>
            </div>
            <Link
              to='/admin/news'
              className='block w-full text-center p-3 bg-gray-700 hover:bg-gray-600 rounded-xl transition-colors text-sm'
            >
              Manage All News
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className='bg-gray-800 p-8 rounded-2xl border border-gray-700'>
          <h3 className='text-xl font-bold text-white mb-6'>Quick Actions</h3>
          <div className='grid grid-cols-2 gap-4'>
            <Link
              to='/admin/products'
              className='p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-700 transition-colors text-center text-sm font-medium'
            >
              Add Product
            </Link>
            <Link
              to='/admin/news'
              className='p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-700 transition-colors text-center text-sm font-medium'
            >
              Post News
            </Link>
            <Link
              to='/admin/requests'
              className='p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-700 transition-colors text-center text-sm font-medium'
            >
              Inquiries
            </Link>
            <Link
              to='/admin/settings'
              className='p-4 bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-700 transition-colors text-center text-sm font-medium'
            >
              Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

import clsx from 'clsx';
