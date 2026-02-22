import { useState, useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { Product } from '@/shared/types/product';
import ProductForm from '@/components/admin/ProductForm';
import { Edit, Trash2, Plus } from 'lucide-react';
import Loading from '@/shared/ui/Loading';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching products:', error);
    } else {
      setProducts(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const supabase = await getSupabase();
    const { error } = await supabase.from('products').delete().eq('id', id);

    if (error) {
      alert('Error deleting product');
    } else {
      fetchProducts();
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleSuccess = () => {
    fetchProducts();
  };

  if (loading && products.length === 0) return <Loading />;

  return (
    <div>
      <div className='flex justify-between items-center mb-8'>
        <h2 className='text-3xl font-bold text-white'>Products Management</h2>
        <button
          onClick={handleAddNew}
          className='bg-neon-green text-black font-bold px-6 py-2 rounded-lg hover:bg-neon-green/90 transition-colors flex items-center gap-2'
        >
          <Plus size={20} />
          Add Product
        </button>
      </div>

      <div className='bg-gray-800 rounded-xl border border-gray-700 overflow-hidden'>
        {products.length === 0 ? (
          <div className='p-8 text-center text-gray-400'>
            No products found. Start by adding one.
          </div>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-left'>
              <thead className='bg-gray-700/50 text-gray-400 uppercase text-xs font-bold'>
                <tr>
                  <th className='p-4'>Name</th>
                  <th className='p-4'>Category</th>
                  <th className='p-4'>Description</th>
                  <th className='p-4 text-right'>Actions</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-gray-700'>
                {products.map((product) => (
                  <tr key={product.id} className='hover:bg-gray-700/30 transition-colors'>
                    <td className='p-4 font-medium text-white'>{product.name}</td>
                    <td className='p-4 text-gray-300'>
                      <span className='px-2 py-1 rounded bg-gray-700 text-xs'>
                        {product.category}
                      </span>
                    </td>
                    <td className='p-4 text-gray-400 max-w-xs truncate'>{product.description}</td>
                    <td className='p-4 text-right space-x-2'>
                      <button
                        onClick={() => handleEdit(product)}
                        className='p-2 text-blue-400 hover:bg-blue-400/10 rounded transition-colors'
                        title='Edit'
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className='p-2 text-red-400 hover:bg-red-400/10 rounded transition-colors'
                        title='Delete'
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
        <ProductForm
          product={editingProduct}
          onClose={() => setIsFormOpen(false)}
          onSuccess={handleSuccess}
        />
      )}
    </div>
  );
}
