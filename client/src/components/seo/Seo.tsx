import { Helmet } from 'react-helmet-async';
import { pageTitle, canonicalUrl, DEFAULT_DESCRIPTION, getSiteUrl } from '../../lib/seo';

type Props = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: string;
  noindex?: boolean;
};

export function Seo({ title, description = DEFAULT_DESCRIPTION, path = '/', image = '/og-default.webp', type = 'website', noindex }: Props) {
  const fullTitle = pageTitle(title);
  const canonical = canonicalUrl(path);
  const siteUrl = getSiteUrl();
  const ogImage = image.startsWith('http') ? image : siteUrl ? `${siteUrl}${image}` : image;
  const isAbsolute = /^https?:\/\//.test(canonical);
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {isAbsolute && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      {isAbsolute && <meta property="og:url" content={canonical} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="sr_RS" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
    </Helmet>
  );
}
