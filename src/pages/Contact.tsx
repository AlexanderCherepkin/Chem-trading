import { useTranslation } from 'react-i18next';
import { MapPin, Mail, Phone } from 'lucide-react';
import ContactMap from '@/shared/ui/specific/ContactMap';
import { useConfig } from '@/shared/providers/ConfigContext';
import ContactForm from '@/shared/ui/specific/ContactForm';
import SEO from '@/components/seo/SEO';

export default function Contact() {
  const { t } = useTranslation();
  const { config } = useConfig();

  return (
    <div className='pb-20'>
      <SEO
        title={t('contact.title')}
        description={t('contact.getInTouch') || 'Contact Us'}
        url='/contact'
      />
      <div className='container mx-auto px-6 pt-[180px] md:pt-[200px]'>
        <h1 className='text-4xl md:text-6xl lg:text-7xl font-actioness font-bold uppercase tracking-tight leading-[0.9] neon-text-lg text-white text-center mb-12'>
          {t('contact.title')}
        </h1>

        <div className='grid md:grid-cols-2 gap-12 lg:gap-24 items-start max-w-6xl mx-auto'>
          {/* Contact Info & Map (Left Column) */}
          <div className='flex flex-col gap-10 w-full'>
            <div className='space-y-3'>
              <h2 className='text-3xl md:text-5xl font-actioness font-bold text-white neon-text-md tracking-wide flex items-center gap-4'>
                {t('contact.getInTouch')}
                <div className='hidden sm:block h-1 w-20 bg-primary rounded-full shadow-[0_0_15px_rgba(57,255,20,0.6)] animate-pulse'></div>
              </h2>
            </div>

            {/* Grid of Contact Cards */}
            <div className='grid sm:grid-cols-2 gap-4'>
              {/* Moscow */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(config.moscow_address || t('contact.moscow_addr')))}`}
                target='_blank'
                rel='noopener noreferrer'
                className='glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden flex flex-col items-start shadow-lg hover:shadow-primary/20 cursor-pointer'
              >
                <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors pointer-events-none' />
                <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 relative z-10'>
                  <MapPin className='w-6 h-6' />
                </div>
                <h3 className='font-bold text-white font-actioness tracking-wide text-xl mb-1 relative z-10'>{t('contact.moscow')}</h3>
                <p className='text-gray-400 font-parker leading-relaxed relative z-10 group-hover:text-white transition-colors'>
                  {config.moscow_address || t('contact.moscow_addr')}
                </p>
              </a>

              {/* Bishkek */}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(String(config.bishkek_address || t('contact.bishkek_addr')))}`}
                target='_blank'
                rel='noopener noreferrer'
                className='glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden flex flex-col items-start shadow-lg hover:shadow-primary/20 cursor-pointer'
              >
                <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors pointer-events-none' />
                <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 relative z-10'>
                  <MapPin className='w-6 h-6' />
                </div>
                <h3 className='font-bold text-white font-actioness tracking-wide text-xl mb-1 relative z-10'>{t('contact.bishkek')}</h3>
                <p className='text-gray-400 font-parker leading-relaxed relative z-10 group-hover:text-white transition-colors'>
                  {config.bishkek_address || t('contact.bishkek_addr')}
                </p>
              </a>

              {/* Email */}
              <a
                href={`mailto:${config.contact_email || 'info@chemtrading.com'}`}
                className='glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden flex flex-col items-start shadow-lg hover:shadow-primary/20 cursor-pointer'
              >
                <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors pointer-events-none' />
                <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 relative z-10'>
                  <Mail className='w-6 h-6' />
                </div>
                <h3 className='font-bold text-white font-actioness tracking-wide text-xl mb-1 relative z-10'>Email</h3>
                <p className='text-gray-400 font-parker leading-relaxed hover:text-white transition-colors break-all relative z-10 group-hover:text-white'>
                  {config.contact_email || 'info@chemtrading.com'}
                </p>
              </a>

              {/* Phone */}
              <a
                href={`tel:${String(config.contact_phone || '+7 (495) 000-00-00').replace(/[^0-9+]/g, '')}`}
                className='glass p-6 rounded-2xl border border-white/5 hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 group relative overflow-hidden flex flex-col items-start shadow-lg hover:shadow-primary/20 cursor-pointer'
              >
                <div className='absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-primary/20 transition-colors pointer-events-none' />
                <div className='w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-4 text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 relative z-10'>
                  <Phone className='w-6 h-6' />
                </div>
                <h3 className='font-bold text-white font-actioness tracking-wide text-xl mb-1 relative z-10'>Phone</h3>
                <p className='text-gray-400 font-parker leading-relaxed relative z-10 group-hover:text-white transition-colors'>
                  {config.contact_phone || '+7 (495) 000-00-00'}
                </p>
              </a>
            </div>

            {/* Interactive Map (Enhanced) */}
            <div className='relative group'>
              <div className='absolute -inset-1 bg-gradient-to-r from-primary/20 to-transparent rounded-3xl blur-xl opacity-30 group-hover:opacity-70 transition duration-500 pointer-events-none'></div>
              <div className='relative h-[300px] md:h-[350px] w-full rounded-3xl overflow-hidden glass border border-white/10 group-hover:border-primary/30 transition-all duration-500 shadow-xl'>
                <ContactMap />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <ContactForm id='contact-form' />
        </div>
      </div>
    </div>
  );
}
