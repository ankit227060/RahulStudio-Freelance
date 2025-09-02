/**
 * SEO Component for dynamic meta tags
 */

import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ 
  title = "RahulStudio - Professional Photography & Videography Services in Delhi",
  description = "Capture your memories with RahulStudio's professional photography and videography services. Specializing in weddings, pre-wedding shoots, cinematic videos, baby photography, and special occasions in Delhi.",
  keywords = "photography, videography, wedding photography, pre-wedding shoot, cinematic video, Delhi photographer, RahulStudio, baby photography, birthday photography",
  canonical = "https://rahulstudio.com",
  image = "/images/og-image.jpg"
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <link rel="canonical" href={canonical} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={canonical} />
      
      {/* Twitter */}
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};

export default SEO;