import { getTenantConnection, normalizeDomain } from '../config/database.js';

export const resolveTenant = async (req, res, next) => {
  try {
    // Get domain from request - check X-Tenant-Domain header first, then host
    let domain = req.headers['x-tenant-domain'];
    
    if (!domain) {
      const host = req.headers.host || req.headers['x-forwarded-host'] || 'localhost';
      domain = normalizeDomain(host);
    } else {
      domain = normalizeDomain(domain);
    }
    
    // Store domain in request
    req.tenantDomain = domain;
    
    // Get tenant connection
    req.tenantConnection = await getTenantConnection(domain);
    
    next();
  } catch (error) {
    console.error('Error resolving tenant:', error);
    res.status(500).json({ success: false, message: 'Error resolving tenant' });
  }
};

