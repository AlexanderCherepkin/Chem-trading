import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { getSupabase } from '@/lib/supabase';
import type { NewsItem } from '@/shared/types/news';
import { X } from 'lucide-react';

interface NewsFormProps {
  news?: NewsItem | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function NewsForm({ news, onClose, onSuccess }: NewsFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsItem>();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (news) {
      reset(news);
    }
  }, [news, reset]);

  const onSubmit = async (data: NewsItem) => {
    setLoading(true);
    setSubmitError(null);

    try {
      const supabase = await getSupabase();
      if (news?.id) {
        const { error } = await supabase
          .from('news')
          .update({
            title: data.title,
            title_en: data.title_en,
            content: data.content,
            content_en: data.content_en,
            image_url: data.image_url,
            published_at: data.published_at || new Date().toISOString(),
          })
          .eq('id', news.id);

        if (error) throw error;
      } else {
        const { error } = await supabase.from('news').insert([
          {
            title: data.title,
            title_en: data.title_en,
            content: data.content,
            content_en: data.content_en,
            image_url: data.image_url,
            published_at: data.published_at || new Date().toISOString(),
          },
        ]);

        if (error) throw error;
      }
      onSuccess();
      onClose();
    } catch (err: unknown) {
      setSubmitError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
      <div className='bg-gray-800 rounded-xl w-full max-w-2xl border border-gray-700 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col'>
        <div className='p-4 border-b border-gray-700 flex justify-between items-center'>
          <h3 className='text-xl font-bold text-white'>
            {news ? 'Edit News' : 'Add News Article'}
          </h3>
          <button onClick={onClose} className='text-gray-400 hover:text-white'>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='p-6 space-y-4 overflow-y-auto'>
          {submitError && (
            <div className='bg-red-500/10 text-red-500 p-3 rounded text-sm mb-4'>{submitError}</div>
          )}

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Title (RU)</label>
              <input
                {...register('title', { required: 'Title is required' })}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              />
              {errors.title && <span className='text-red-400 text-xs'>{errors.title.message}</span>}
            </div>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Title (EN)</label>
              <input
                {...register('title_en')}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              />
            </div>
          </div>

          <div>
            <label className='block text-gray-400 text-sm mb-1'>Content (RU)</label>
            <textarea
              {...register('content', { required: 'Content is required' })}
              rows={4}
              className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
            />
            {errors.content && (
              <span className='text-red-400 text-xs'>{errors.content.message}</span>
            )}
          </div>

          <div>
            <label className='block text-gray-400 text-sm mb-1'>Content (EN)</label>
            <textarea
              {...register('content_en')}
              rows={4}
              className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
            />
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Image URL</label>
              <input
                {...register('image_url')}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              />
            </div>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Published Date</label>
              <input
                {...register('published_at')}
                type='datetime-local'
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              />
            </div>
          </div>

          <div className='flex justify-end gap-3 pt-4 border-t border-gray-700 mt-6'>
            <button
              type='button'
              onClick={onClose}
              className='px-4 py-2 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors'
            >
              Cancel
            </button>
            <button
              type='submit'
              disabled={loading}
              className='px-4 py-2 rounded-lg bg-neon-green text-black font-bold hover:bg-neon-green/90 transition-colors disabled:opacity-50'
            >
              {loading ? 'Saving...' : 'Save News'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
