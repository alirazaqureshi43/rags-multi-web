/**
 * Domain resolver utility for multi-tenant support
 */

export const normalizeDomain = (domain) => {
  if (!domain) {
    // In browser, get from window.location
    if (typeof window !== 'undefined') {
      domain = window.location.hostname;
    } else {
      return 'localhost';
    }
  }
  
  // Remove protocol
  domain = domain.replace(/^https?:\/\//, '');
  
  // Remove www
  domain = domain.replace(/^www\./, '');
  
  // Remove port
  domain = domain.split(':')[0];
  
  // Remove trailing slash
  domain = domain.replace(/\/$/, '');
  
  return domain.toLowerCase();
};

export const getDomainFromRequest = (headers) => {
  const host = headers?.host || headers?.['x-forwarded-host'] || 'localhost';
  return normalizeDomain(host);
};

export const getBackendUrl = () => {
  if (typeof window !== 'undefined') {
    return process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000';
  }
  return process.env.BACKEND_URL || 'http://localhost:5000';
};

