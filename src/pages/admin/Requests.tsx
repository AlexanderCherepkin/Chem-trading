import { useState, useEffect } from 'react';
import { getSupabase } from '@/lib/supabase';
import { Trash2, MessageSquare, Clock, Building, Mail, Phone, Eye } from 'lucide-react';
import Loading from '@/shared/ui/Loading';
import clsx from 'clsx';

interface ContactRequest {
  id: string;
  created_at: string;
  from_name: string;
  company: string;
  from_email: string;
  phone: string;
  message: string;
  status: 'new' | 'read' | 'contacted';
}

export default function Requests() {
  const [requests, setRequests] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState<ContactRequest | null>(null);

  const fetchRequests = async () => {
    setLoading(true);
    const supabase = await getSupabase();
    const { data, error } = await supabase
      .from('contact_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching requests:', error);
    } else {
      setRequests(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this request?')) return;

    const supabase = await getSupabase();
    const { error } = await supabase.from('contact_requests').delete().eq('id', id);

    if (error) {
      alert('Error deleting request');
    } else {
      fetchRequests();
      if (selectedRequest?.id === id) setSelectedRequest(null);
    }
  };

  const updateStatus = async (id: string, status: ContactRequest['status']) => {
    const supabase = await getSupabase();
    const { error } = await supabase.from('contact_requests').update({ status }).eq('id', id);

    if (error) {
      alert('Error updating status');
    } else {
      fetchRequests();
      if (selectedRequest?.id === id) {
        setSelectedRequest({ ...selectedRequest, status });
      }
    }
  };

  const handleView = (request: ContactRequest) => {
    setSelectedRequest(request);
    if (request.status === 'new') {
      updateStatus(request.id, 'read');
    }
  };

  if (loading && requests.length === 0) return <Loading />;

  return (
    <div className='space-y-8'>
      <div className='flex justify-between items-center'>
        <h2 className='text-3xl font-bold text-white'>Contact Requests</h2>
        <div className='text-sm text-gray-400'>
          Total: <span className='text-neon-green font-bold'>{requests.length}</span>
        </div>
      </div>

      <div className='grid lg:grid-cols-3 gap-8'>
        {/* List */}
        <div className='lg:col-span-1 space-y-4 max-h-[calc(100vh-200px)] overflow-auto pr-2 custom-scrollbar'>
          {requests.length === 0 ? (
            <div className='bg-gray-800 p-8 rounded-xl border border-gray-700 text-center text-gray-500'>
              No requests yet.
            </div>
          ) : (
            requests.map((req) => (
              <div
                key={req.id}
                onClick={() => handleView(req)}
                className={clsx(
                  'p-4 rounded-xl border transition-all cursor-pointer group',
                  selectedRequest?.id === req.id
                    ? 'bg-gray-700 border-neon-green/50'
                    : 'bg-gray-800 border-gray-700 hover:border-gray-500',
                )}
              >
                <div className='flex justify-between items-start mb-2'>
                  <span
                    className={clsx(
                      'text-[10px] uppercase font-bold px-2 py-0.5 rounded',
                      req.status === 'new'
                        ? 'bg-neon-green text-black'
                        : req.status === 'read'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-gray-700 text-gray-400',
                    )}
                  >
                    {req.status}
                  </span>
                  <button
                    onClick={(e) => handleDelete(req.id, e)}
                    className='text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity'
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <h3 className='font-bold text-white truncate'>{req.from_name}</h3>
                <p className='text-xs text-gray-400 truncate'>{req.company}</p>
                <div className='mt-4 flex items-center justify-between text-[10px] text-gray-500'>
                  <div className='flex items-center gap-1'>
                    <Clock size={10} />
                    {new Date(req.created_at).toLocaleDateString()}
                  </div>
                  <Eye
                    size={12}
                    className={selectedRequest?.id === req.id ? 'text-neon-green' : ''}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Detail View */}
        <div className='lg:col-span-2'>
          {selectedRequest ? (
            <div className='bg-gray-800 rounded-2xl border border-gray-700 p-8 sticky top-0'>
              <div className='flex justify-between items-start mb-8 pb-6 border-b border-gray-700'>
                <div>
                  <h3 className='text-2xl font-bold text-white mb-1'>
                    {selectedRequest.from_name}
                  </h3>
                  <p className='text-neon-green font-medium flex items-center gap-2'>
                    <Building size={16} />
                    {selectedRequest.company}
                  </p>
                </div>
                <div className='flex gap-2'>
                  <button
                    onClick={() => updateStatus(selectedRequest.id, 'contacted')}
                    className={clsx(
                      'px-4 py-2 rounded-lg text-xs font-bold transition-colors',
                      selectedRequest.status === 'contacted'
                        ? 'bg-neon-green text-black'
                        : 'bg-gray-700 text-gray-400 hover:bg-gray-600',
                    )}
                  >
                    Mark as Contacted
                  </button>
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6 mb-8'>
                <div className='flex items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-700'>
                  <div className='p-3 bg-neon-green/10 rounded-lg text-neon-green'>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className='text-xs text-gray-500 uppercase'>Email</p>
                    <a
                      href={`mailto:${selectedRequest.from_email}`}
                      className='text-white hover:text-neon-green transition-colors'
                    >
                      {selectedRequest.from_email}
                    </a>
                  </div>
                </div>
                <div className='flex items-center gap-4 bg-gray-900/50 p-4 rounded-xl border border-gray-700'>
                  <div className='p-3 bg-neon-green/10 rounded-lg text-neon-green'>
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className='text-xs text-gray-500 uppercase'>Phone</p>
                    <a
                      href={`tel:${selectedRequest.phone}`}
                      className='text-white hover:text-neon-green transition-colors'
                    >
                      {selectedRequest.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className='space-y-4'>
                <h4 className='flex items-center gap-2 text-gray-400 font-bold uppercase text-xs tracking-wider'>
                  <MessageSquare size={14} />
                  Message
                </h4>
                <div className='bg-gray-900/50 p-6 rounded-2xl border border-gray-700 text-gray-300 leading-relaxed whitespace-pre-wrap'>
                  {selectedRequest.message}
                </div>
              </div>

              <div className='mt-8 pt-6 border-t border-gray-700 flex justify-between items-center text-xs text-gray-500'>
                <span>ID: {selectedRequest.id}</span>
                <span>Received at: {new Date(selectedRequest.created_at).toLocaleString()}</span>
              </div>
            </div>
          ) : (
            <div className='h-full min-h-[400px] flex flex-col items-center justify-center bg-gray-800/50 border border-dashed border-gray-700 rounded-2xl text-gray-500'>
              <MessageSquare size={48} className='mb-4 opacity-20' />
              <p>Select a request from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
