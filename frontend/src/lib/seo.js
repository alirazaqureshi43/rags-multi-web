/**
 * SEO utility functions for generating meta tags
 */

export const generateMetadata = (pageData, siteData) => {
  const defaultTitle = siteData?.name || 'My Rags';
  const defaultDescription = siteData?.description || 'The universal solution for all your cleaning needs';
  
  const title = pageData?.seo?.metaTitle || pageData?.title || defaultTitle;
  const description = pageData?.seo?.metaDescription || pageData?.excerpt || pageData?.description || defaultDescription;
  const image = pageData?.seo?.ogImage || pageData?.featuredImage || pageData?.image || siteData?.logo;
  
  return {
    title: title,
    description: description,
    openGraph: {
      title: pageData?.seo?.ogTitle || title,
      description: pageData?.seo?.ogDescription || description,
      images: image ? [{ url: image }] : [],
      type: pageData?.seo?.ogType || 'website',
      siteName: siteData?.name || defaultTitle,
    },
    twitter: {
      card: pageData?.seo?.twitterCard || 'summary_large_image',
      title: pageData?.seo?.twitterTitle || title,
      description: pageData?.seo?.twitterDescription || description,
      images: pageData?.seo?.twitterImage || image ? [pageData?.seo?.twitterImage || image] : [],
    },
    keywords: pageData?.seo?.metaKeywords?.join(', ') || '',
  };
};

export const generatePageMetadata = async (domain, slug) => {
  try {
    const { siteApi, pageApi } = await import('./api.js');
    
    const [siteResponse, pageResponse] = await Promise.all([
      siteApi.getByDomain(domain),
      pageApi.getBySlug(domain, slug).catch(() => ({ success: false })),
    ]);
    
    const siteData = siteResponse.success ? siteResponse.data : null;
    const pageData = pageResponse.success ? pageResponse.data : null;
    
    return generateMetadata(pageData, siteData);
  } catch (error) {
    console.error('Error generating page metadata:', error);
    return generateMetadata(null, null);
  }
};

export const generatePostMetadata = async (domain, slug) => {
  try {
    const { siteApi, postApi } = await import('./api.js');
    
    const [siteResponse, postResponse] = await Promise.all([
      siteApi.getByDomain(domain),
      postApi.getBySlug(domain, slug).catch(() => ({ success: false })),
    ]);
    
    const siteData = siteResponse.success ? siteResponse.data : null;
    const postData = postResponse.success ? postResponse.data : null;
    
    return generateMetadata(postData, siteData);
  } catch (error) {
    console.error('Error generating post metadata:', error);
    return generateMetadata(null, null);
  }
};

export const generateProductMetadata = async (domain, slug) => {
  try {
    const { siteApi, productApi } = await import('./api.js');
    
    const [siteResponse, productResponse] = await Promise.all([
      siteApi.getByDomain(domain),
      productApi.getBySlug(domain, slug).catch(() => ({ success: false })),
    ]);
    
    const siteData = siteResponse.success ? siteResponse.data : null;
    const productData = productResponse.success ? productResponse.data : null;
    
    return generateMetadata(productData, siteData);
  } catch (error) {
    console.error('Error generating product metadata:', error);
    return generateMetadata(null, null);
  }
};

