import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { getSite } from '@/lib/data';

export default function Seo({ title, description, noindex = false }) {
  const { seo } = getSite();
  const { pathname } = useLocation();
  const fullTitle = title ? seo.titleTemplate.replace('%s', title) : seo.defaultTitle;
  const desc = description || seo.description;
  const url = `${seo.siteUrl}${pathname}`;
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={seo.locale} />
      <meta name="twitter:card" content="summary" />
      {noindex && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
