import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, url, type = 'website' }) => {
  const siteTitle = title ? `${title} | Gurnam Farms` : 'Gurnam Farms | Premium Farm-to-Home Vegetables in Punjab';
  const siteDesc = description || 'Join our seasonal harvest program and enjoy naturally grown vegetables delivered fresh to families across Patiala, Punjab.';
  
  return (
    <Helmet>
      {/* Standard metadata tags */}
      <title>{siteTitle}</title>
      <meta name="description" content={siteDesc} />
      
      {/* Open Graph tags */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={siteDesc} />
      {url && <meta property="og:url" content={url} />}
      
      {/* Twitter tags */}
      <meta name="twitter:creator" content="@gurnamfarms" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={siteDesc} />
    </Helmet>
  );
};

export default SEO;
