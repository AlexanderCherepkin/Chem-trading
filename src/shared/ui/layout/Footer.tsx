import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Linkedin, Send, Globe, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com/company/chemtrading', label: 'LinkedIn' },
    { icon: Send, href: 'https://t.me/chemtrading', label: 'Telegram' },
    { icon: Twitter, href: 'https://twitter.com/chemtrading', label: 'X (Twitter)' },
  ];

  return (
    <footer className="bg-[#080B10] py-16 border-t border-white/5 mt-auto">
      <div className="container mx-auto px-6">

        {/* Main Grid: 5 columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Column 1: Brand */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2 group mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors">
                <Globe className="w-4 h-4 text-primary" />
              </div>
              <span className="text-lg font-actioness text-white tracking-wider">CT</span>
            </Link>
            <p className="text-xs text-gray-500 leading-relaxed mt-3 max-w-[200px] font-parker">
              {t('footer.brand_desc')}
            </p>
            {/* Social Icons */}
            <div className="flex gap-2 mt-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2 rounded-lg bg-white/5 hover:bg-primary/20 border border-white/5 hover:border-primary/30 transition-all group"
                >
                  <Icon className="w-3.5 h-3.5 text-gray-500 group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Market Segments */}
          <nav aria-label="Market Segments">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">{t('footer.market')}</h4>
            <ul className="space-y-2.5">
              {[
                { label: t('footer.products_oil'), to: '/products' },
                { label: t('footer.products_lpg'), to: '/products' },
                { label: t('footer.products_petro'), to: '/products' },
                { label: t('footer.products_bitumen'), to: '/products' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="text-xs text-gray-500 hover:text-primary transition-colors font-parker">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Operations */}
          <nav aria-label="Operations">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">{t('footer.operations')}</h4>
            <ul className="space-y-2.5">
              {[
                { label: t('footer.geography_link'), to: '/geography' },
                { label: t('footer.activities_link'), to: '/activities' },
                { label: t('footer.archive_link'), to: '/archive' },
                { label: t('footer.knowledge_link'), to: '/knowledge' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="text-xs text-gray-500 hover:text-primary transition-colors font-parker">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Company */}
          <nav aria-label="Company">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2.5">
              {[
                { label: t('footer.about_link'), to: '/about' },
                { label: t('footer.news_link'), to: '/news' },
                { label: t('footer.compliance_link'), to: '/about' },
                { label: t('footer.dao_link'), to: '/about' },
              ].map(link => (
                <li key={link.label}>
                  <Link to={link.to} className="text-xs text-gray-500 hover:text-primary transition-colors font-parker">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 5: Contact */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-gray-600 mt-0.5 shrink-0" />
                <span className="text-xs text-gray-500 font-parker leading-relaxed">
                  {t('contact.moscow_addr')}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                <a href="mailto:info@chem-trading.com" className="text-xs text-gray-500 hover:text-primary transition-colors font-parker">
                  info@chem-trading.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-gray-600 shrink-0" />
                <a href="tel:+74951234567" className="text-xs text-gray-500 hover:text-primary transition-colors font-parker">
                  +7 (495) 123-45-67
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Legal Links */}
          <div className="flex items-center gap-4 text-[10px] text-gray-600">
            <Link to="/terms" className="hover:text-gray-400 transition-colors">{t('footer.terms')}</Link>
            <span className="text-gray-700">|</span>
            <Link to="/privacy" className="hover:text-gray-400 transition-colors">{t('footer.privacy')}</Link>
            <span className="text-gray-700">|</span>
            <Link to="/sitemap" className="hover:text-gray-400 transition-colors">{t('footer.sitemap')}</Link>
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-gray-600 font-mono">
            © {year} Chem Trading. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
