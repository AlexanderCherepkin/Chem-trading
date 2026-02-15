import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { MapPin, Mail, Phone, Send, CheckCircle, AlertCircle } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import ContactMap from '@/shared/ui/specific/ContactMap';
import { supabase } from '@/lib/supabase';
import { useConfig } from '@/shared/providers/ConfigContext';
import SEO from '@/components/seo/SEO';

const contactSchema = z.object({
  from_name: z.string().min(2, 'Name is required'),
  company: z.string().min(2, 'Company name is required'),
  from_email: z.string().email('Invalid email address'),
  phone: z.string().min(6, 'Phone number is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { t } = useTranslation();
  const { config } = useConfig();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('idle');

    // 1. Save to Supabase (Backup)
    try {
      const { error: dbError } = await supabase.from('contact_requests').insert([
        {
          from_name: data.from_name,
          company: data.company,
          from_email: data.from_email,
          phone: data.phone,
          message: data.message,
          status: 'new',
        },
      ]);

      if (dbError) {
        console.error('Supabase Backup Error:', dbError);
        // We don't stop the flow here, we still want to try sending the email
      }
    } catch (err) {
      console.error('Supabase Unexpected Error:', err);
    }

    // 2. Send via EmailJS
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS environment variables missing.');
      setSubmitStatus('error');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('service_id', serviceId);
      formData.append('template_id', templateId);
      formData.append('user_id', publicKey);

      // Append text fields from the validated data
      formData.append('from_name', data.from_name);
      formData.append('company', data.company);
      formData.append('from_email', data.from_email);
      formData.append('phone', data.phone);
      formData.append('message', data.message);

      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send-form', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`EmailJS API Error: ${response.status} ${errorText}`);
      }

      console.log('EmailJS sent successfully via Manual Fetch!');
      setSubmitStatus('success');
      reset();
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    }
  };

  return (
    <div className='pb-20'>
      <SEO
        title={t('contact.title')}
        description={t('contact.getInTouch') || 'Contact Us'}
        url='/contact'
      />
      <div className='container mx-auto px-6 pt-[180px] md:pt-[200px]'>
        <h1 className='text-5xl md:text-8xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'>
          {t('contact.title')}
        </h1>

        <div className='grid md:grid-cols-2 gap-12 lg:gap-24 items-start max-w-6xl mx-auto'>
          {/* Contact Info */}
          <div className='space-y-8'>
            <div className='space-y-8'>
              <h2 className='text-3xl font-actioness font-bold text-white mb-8 neon-text-md'>{t('contact.getInTouch')}</h2>

              <div className='flex items-start gap-4'>
                <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
                  <MapPin className='w-5 h-5 text-primary' />
                </div>
                <div>
                  <h3 className='font-bold text-white font-actioness tracking-wide mb-1'>{t('contact.moscow')}</h3>
                  <p className='text-gray-400 font-parker leading-relaxed'>
                    {config.moscow_address || t('contact.moscow_addr')}
                  </p>
                </div>
              </div>

              <div className='flex items-start gap-4'>
                <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
                  <MapPin className='w-5 h-5 text-primary' />
                </div>
                <div>
                  <h3 className='font-bold text-white font-actioness tracking-wide mb-1'>{t('contact.bishkek')}</h3>
                  <p className='text-gray-400 font-parker leading-relaxed'>
                    {config.bishkek_address || t('contact.bishkek_addr')}
                  </p>
                </div>
              </div>

              <div className='flex items-center gap-4'>
                <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
                  <Mail className='w-5 h-5 text-primary' />
                </div>
                <a
                  href={`mailto:${config.contact_email || 'info@chemtrading.com'}`}
                  className='text-gray-400 hover:text-white transition-colors font-parker'
                >
                  {config.contact_email || 'info@chemtrading.com'}
                </a>
              </div>

              <div className='flex items-center gap-4'>
                <div className='w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
                  <Phone className='w-5 h-5 text-primary' />
                </div>
                <span className='text-gray-400 font-parker'>
                  {config.contact_phone || '+7 (495) 000-00-00'}
                </span>
              </div>
            </div>

            {/* Interactive Map */}
            <div className='h-full min-h-[400px] rounded-3xl overflow-hidden glass border border-white/10'>
              <ContactMap />
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className='glass rounded-3xl p-8 md:p-10 shadow-[0_0_30px_rgba(0,0,0,0.2)]'
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit(onSubmit)}
              className='space-y-6 relative'
              encType='multipart/form-data'
            >
              {/* Status Overlay */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className='absolute inset-0 bg-[#0D1117]/95 backdrop-blur-md flex flex-col items-center justify-center text-center z-10 rounded-2xl border border-primary/20'
                  >
                    <CheckCircle className='w-16 h-16 text-primary mb-4 drop-shadow-[0_0_10px_rgba(56,255,20,0.5)]' />
                    <h3 className='text-2xl font-bold text-white mb-2 font-actioness'>{t('common.success')}</h3>
                    <button
                      type='button'
                      onClick={() => setSubmitStatus('idle')}
                      className='text-primary hover:text-white hover:underline mt-4 font-parker transition-colors'
                    >
                      {t('contact.sendAnother')}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium text-gray-400 mb-2 font-parker'>
                    {t('contact.form.name')}
                  </label>
                  <input
                    {...register('from_name')}
                    className={clsx(
                      'w-full bg-white/5 border rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all font-parker focus:bg-white/10 placeholder:text-gray-600',
                      errors.from_name ? 'border-red-500' : 'border-white/10',
                    )}
                    placeholder='John Doe'
                  />
                  {errors.from_name && (
                    <p className='text-red-500 text-xs mt-1 font-parker'>{errors.from_name.message}</p>
                  )}
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-400 mb-2 font-parker'>
                    {t('contact.form.company')}
                  </label>
                  <input
                    {...register('company')}
                    className={clsx(
                      'w-full bg-white/5 border rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all font-parker focus:bg-white/10 placeholder:text-gray-600',
                      errors.company ? 'border-red-500' : 'border-white/10',
                    )}
                    placeholder='Company Ltd'
                  />
                  {errors.company && (
                    <p className='text-red-500 text-xs mt-1 font-parker'>{errors.company.message}</p>
                  )}
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium text-gray-400 mb-2 font-parker'>
                    {t('contact.form.email')}
                  </label>
                  <input
                    {...register('from_email')}
                    className={clsx(
                      'w-full bg-white/5 border rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all font-parker focus:bg-white/10 placeholder:text-gray-600',
                      errors.from_email ? 'border-red-500' : 'border-white/10',
                    )}
                    placeholder='john@example.com'
                  />
                  {errors.from_email && (
                    <p className='text-red-500 text-xs mt-1 font-parker'>{errors.from_email.message}</p>
                  )}
                </div>
                <div>
                  <label className='block text-sm font-medium text-gray-400 mb-2 font-parker'>
                    {t('contact.form.phone')}
                  </label>
                  <input
                    {...register('phone')}
                    className={clsx(
                      'w-full bg-white/5 border rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all font-parker focus:bg-white/10 placeholder:text-gray-600',
                      errors.phone ? 'border-red-500' : 'border-white/10',
                    )}
                    placeholder='+1 234 567 890'
                  />
                  {errors.phone && (
                    <p className='text-red-500 text-xs mt-1 font-parker'>{errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-400 mb-2 font-parker'>
                  {t('contact.form.message')}
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className={clsx(
                    'w-full bg-white/5 border rounded-xl px-4 py-3 text-white outline-none focus:border-primary/50 transition-all font-parker focus:bg-white/10 placeholder:text-gray-600 resize-none',
                    errors.message ? 'border-red-500' : 'border-white/10',
                  )}
                  placeholder='How can we help you?'
                />
                {errors.message && (
                  <p className='text-red-500 text-xs mt-1 font-parker'>{errors.message.message}</p>
                )}
              </div>

              {submitStatus === 'error' && (
                <div className='flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg text-sm font-parker border border-red-500/20'>
                  <AlertCircle className='w-4 h-4' />
                  {t('common.error')}
                </div>
              )}

              <button
                type='submit'
                disabled={isSubmitting}
                className='w-full bg-primary text-background font-bold py-4 rounded-xl hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 hover:shadow-[0_0_20px_rgba(56,255,20,0.4)] hover:scale-[1.02] active:scale-[0.98]'
              >
                {isSubmitting ? (
                  t('common.sending')
                ) : (
                  <>
                    {t('common.send')}
                    <Send className='w-5 h-5' />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
