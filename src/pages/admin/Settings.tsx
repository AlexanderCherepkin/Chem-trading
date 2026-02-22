import { useState, useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';
import type { SiteSetting } from '@/shared/types/settings';
import { Save, RefreshCw } from 'lucide-react';
import Loading from '@/shared/ui/Loading';

export default function Settings() {
  const [settings, setSettings] = useState<SiteSetting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const fetchSettings = async () => {
    setLoading(true);
    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .order('key', { ascending: true });

    if (error) {
      console.error('Error fetching settings:', error);
    } else {
      setSettings(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const handleChange = (id: string, value: string) => {
    setSettings((prev) => prev.map((s) => (s.id === id ? { ...s, value } : s)));
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const supabase = await getSupabase();
      for (const setting of settings) {
        const { error } = await supabase
          .from('site_settings')
          .update({ value: setting.value, updated_at: new Date().toISOString() })
          .eq('id', setting.id);

        if (error) throw error;
      }
      setMessage({ type: 'success', text: 'Settings saved successfully!' });
    } catch (err: unknown) {
      setMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Error saving settings',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className='max-w-4xl mx-auto'>
      <div className='flex justify-between items-center mb-8'>
        <h2 className='text-3xl font-bold text-white'>Site Configuration</h2>
        <div className='flex gap-4'>
          <button
            onClick={fetchSettings}
            className='p-2 text-gray-400 hover:text-white transition-colors'
            title='Refresh'
          >
            <RefreshCw size={20} />
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className='bg-neon-green text-black font-bold px-6 py-2 rounded-lg hover:bg-neon-green/90 transition-colors flex items-center gap-2 disabled:opacity-50'
          >
            <Save size={20} />
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg mb-6 ${message.type === 'success' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}
        >
          {message.text}
        </div>
      )}

      <div className='bg-gray-800 rounded-xl border border-gray-700 divide-y divide-gray-700'>
        {settings.length === 0 ? (
          <div className='p-8 text-center text-gray-400'>No settings found in the database.</div>
        ) : (
          settings.map((setting) => (
            <div key={setting.id} className='p-6'>
              <label className='block text-gray-400 text-sm font-bold uppercase tracking-wider mb-2'>
                {setting.key.replace(/_/g, ' ')}
              </label>
              <input
                value={setting.value}
                onChange={(e) => handleChange(setting.id, e.target.value)}
                className='w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-green outline-none transition-colors'
              />
            </div>
          ))
        )}
      </div>

      <div className='mt-8 p-6 bg-blue-500/5 border border-blue-500/20 rounded-xl'>
        <p className='text-sm text-blue-400'>
          <strong>Note:</strong> These settings control general site information like contact
          emails, phone numbers, and office addresses shown in the footer and contact pages.
        </p>
      </div>
    </div>
  );
}
