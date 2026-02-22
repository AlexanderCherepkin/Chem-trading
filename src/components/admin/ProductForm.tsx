import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { getSupabase } from '@/lib/supabase';
import type { Product } from '@/shared/types/product';
import { X } from 'lucide-react';

interface ProductFormProps {
  product?: Product | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function ProductForm({ product, onClose, onSuccess }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Product>();
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (product) {
      reset(product);
    }
  }, [product, reset]);

  const onSubmit = async (data: Product) => {
    setLoading(true);
    setSubmitError(null);

    try {
      const supabase = await getSupabase();
      if (product?.id) {
        // Update
        const { error } = await supabase
          .from('products')
          .update({
            name: data.name,
            description: data.description,
            category: data.category,
            image_url: data.image_url,
            // i18n
            name_en: data.name_en,
            description_en: data.description_en,
            category_en: data.category_en,
          })
          .eq('id', product.id);

        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase.from('products').insert([
          {
            name: data.name,
            description: data.description,
            category: data.category,
            image_url: data.image_url,
            // i18n
            name_en: data.name_en,
            description_en: data.description_en,
            category_en: data.category_en,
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
      <div className='bg-gray-800 rounded-xl w-full max-w-lg border border-gray-700 shadow-2xl overflow-hidden'>
        <div className='p-4 border-b border-gray-700 flex justify-between items-center'>
          <h3 className='text-xl font-bold text-white'>
            {product ? 'Edit Product' : 'Add New Product'}
          </h3>
          <button onClick={onClose} className='text-gray-400 hover:text-white'>
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className='p-6 space-y-4'>
          {submitError && (
            <div className='bg-red-500/10 text-red-500 p-3 rounded text-sm mb-4'>{submitError}</div>
          )}

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Name (RU)</label>
              <input
                {...register('name', { required: 'Name is required' })}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              />
              {errors.name && <span className='text-red-400 text-xs'>{errors.name.message}</span>}
            </div>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Name (EN)</label>
              <input
                {...register('name_en')}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
                placeholder='Product Name in English'
              />
            </div>
          </div>

          <div className='grid grid-cols-2 gap-4'>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Category (RU)</label>
              <select
                {...register('category', { required: 'Category is required' })}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              >
                <option value=''>Выберите категорию</option>
                <option value='Industrial Chemistry'>Промышленная химия</option>
                <option value='Food Additives'>Пищевые добавки</option>
                <option value='Pharmacy'>Фармацевтика</option>
                <option value='Cosmetics'>Косметика</option>
                <option value='Solvents'>Растворители</option>
              </select>
              {errors.category && (
                <span className='text-red-400 text-xs'>{errors.category.message}</span>
              )}
            </div>
            <div>
              <label className='block text-gray-400 text-sm mb-1'>Category (EN)</label>
              <input
                {...register('category_en')}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
                placeholder='Category in English (Manual Override or Select)'
              />
            </div>
          </div>

          <div>
            <label className='block text-gray-400 text-sm mb-1'>Description (RU)</label>
            <textarea
              {...register('description')}
              rows={3}
              className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
            />
          </div>

          <div>
            <label className='block text-gray-400 text-sm mb-1'>Description (EN)</label>
            <textarea
              {...register('description_en')}
              rows={3}
              className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
              placeholder='Description in English'
            />
          </div>

          <div>
            <label className='block text-gray-400 text-sm mb-1'>Image URL</label>
            <input
              {...register('image_url')}
              placeholder='https://...'
              className='w-full bg-gray-900 border border-gray-700 rounded-lg p-2 text-white focus:border-neon-green outline-none'
            />
            <p className='text-xs text-gray-500 mt-1'>Provide a direct link to an image.</p>
          </div>

          <div className='flex justify-end gap-3 pt-4'>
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
              {loading ? 'Saving...' : 'Save Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
