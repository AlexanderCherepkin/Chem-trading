import { useState, useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { NewsItem } from '@/shared/types/news';
import NewsForm from '@/components/admin/NewsForm';
import { Edit, Trash2, Plus, Calendar } from 'lucide-react';
import Loading from '@/shared/ui/Loading';

export default function News() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  const fetchNews = async () => {
    setLoading(true);
    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false });

    if (error) {
      console.error('Error fetching news:', error);
    } else {
      setNews(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this news article?')) return;

    const supabase = await getSupabase();
    const { error } = await supabase.from('news').delete().eq('id', id);

    if (error) {
      alert('Error deleting news');
    } else {
      fetchNews();
    }
  };

  const handleEdit = (item: NewsItem) => {
    setEditingNews(item);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingNews(null);
    setIsFormOpen(true);
  };

  if (loading && news.length === 0) return <Loading />;

  return (
    <div>
      <div className='flex justify-between items-center mb-8'>
        <h2 className='text-3xl font-bold text-white'>News Management</h2>
        <button
          onClick={handleAddNew}
          className='bg-neon-green text-black font-bold px-6 py-2 rounded-lg hover:bg-neon-green/90 transition-colors flex items-center gap-2'
        >
          <Plus size={20} />
          Add Article
        </button>
      </div>

      <div className='bg-gray-800 rounded-xl border border-gray-700 overflow-hidden'>
        {news.length === 0 ? (
          <div className='p-8 text-center text-gray-400'>No news found.</div>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-left'>
              <thead className='bg-gray-700/50 text-gray-400 uppercase text-xs font-bold'>
                <tr>
                  <th className='p-4'>Title</th>
                  <th className='p-4'>Published At</th>
                  <th className='p-4 text-right'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700'>
                {news.map((item) => (
                  <tr key={item.id} className='hover:bg-gray-700/30 transition-colors'>
                    <td className='p-4 font-medium text-white max-w-md truncate'>{item.title}</td>
                    <td className='p-4 text-gray-400'>
                      <div className='flex items-center gap-2'>
                        <Calendar size={14} />
                        {new Date(item.published_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className='p-4 text-right space-x-2'>
                      <button
                        onClick={() => handleEdit(item)}
                        className='p-2 text-blue-400 hover:bg-blue-400/10 rounded transition-colors'
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className='p-2 text-red-400 hover:bg-red-400/10 rounded transition-colors'
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {isFormOpen && (
        <NewsForm news={editingNews} onClose={() => setIsFormOpen(false)} onSuccess={fetchNews} />
      )}
    </div>
  );
}
