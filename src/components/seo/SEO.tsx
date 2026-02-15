import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
}

const SITE_URL = 'https://chem-trading.com';
const DEFAULT_TITLE = 'Chem Trading | International Chemical Trading & Logistics';
const DEFAULT_DESCRIPTION =
  'Global partner in chemical supply chain management. Professional trading, logistics, and distribution of chemical products worldwide.';
const DEFAULT_KEYWORDS =
  'chemical trading, logistics, supply chain, international trade, chem trading';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const SEO = ({
  title,
  description = DEFAULT_DESCRIPTION,
  keywords = DEFAULT_KEYWORDS,
  image,
  url,
}: SEOProps) => {
  const currentTitle = title
    ? title.includes('Chem Trading')
      ? title
      : `${title} | Chem Trading`
    : DEFAULT_TITLE;
  const metaUrl = url ? (url.startsWith('http') ? url : `${SITE_URL}${url}`) : SITE_URL;
  const metaImage = image
    ? image.startsWith('http')
      ? image
      : `${SITE_URL}${image}`
    : DEFAULT_OG_IMAGE;

  return (
    <Helmet>
      {/* Standard metadata */}
      <title>{currentTitle}</title>
      <meta name='description' content={description} />
      <meta name='keywords' content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property='og:type' content='website' />
      <meta property='og:url' content={metaUrl} />
      <meta property='og:title' content={currentTitle} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={metaImage} />

      {/* Twitter */}
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:url' content={metaUrl} />
      <meta name='twitter:title' content={currentTitle} />
      <meta name='twitter:description' content={description} />
      <meta name='twitter:image' content={metaImage} />
    </Helmet>
  );
};

export default SEO;
