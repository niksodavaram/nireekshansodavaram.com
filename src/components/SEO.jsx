import React from 'react';
import { Helmet } from 'react-helmet';
import { useLocation } from 'react-router-dom';

const SEO = ({ 
  title, 
  description, 
  keywords = "cloud architecture, devsecops, system integration, defence, government, banking, aws, azure", 
  image = "https://horizons-cdn.hostinger.com/d30fad63-7fdc-4312-9101-ce02b3aaea0a/whatsapp-image-2026-01-25-at-13.21.42-kWOTX.jpeg",
  type = "website",
  noIndex = false,
  schemas = []
}) => {
  const location = useLocation();
  const siteUrl = "https://novastack.com.au"; // Placeholder domain
  const fullUrl = `${siteUrl}${location.pathname}`;
  
  const defaultTitle = "NovaStack Technologies | Secure Cloud Architecture & DevSecOps";
  const defaultDescription = "Dr. Nireekshan Sodavaram - Principal Consultant specializing in secure cloud platforms for Defence, Government, and Banking sectors.";

  const finalTitle = title ? `${title} | NovaStack` : defaultTitle;
  const finalDescription = description || defaultDescription;

  return (
    <Helmet>
      {/* Standard Metadata */}
      <title>{finalTitle}</title>
      <meta name="description" content={finalDescription} />
      <meta name="keywords" content={keywords} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={finalTitle} />
      <meta property="og:description" content={finalDescription} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="NovaStack Technologies" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={finalTitle} />
      <meta name="twitter:description" content={finalDescription} />
      <meta name="twitter:image" content={image} />

      {/* Structured Data (JSON-LD) */}
      {schemas.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(schemas)}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;