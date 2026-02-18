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
          <ContactForm id='contact-form' />
        </div>
      </div>
    </div>
  );
}
