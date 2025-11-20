import express from 'express';
import { resolveTenant } from '../middleware/tenant.js';
import { authenticateToken } from '../middleware/auth.js';
import Site from '../models/Site.js';

const router = express.Router();

// Get SEO settings for a domain
router.get('/domain/:domain', async (req, res) => {
  try {
    const { domain } = req.params;
    const site = await Site.findOne({ domain: domain.toLowerCase() });
    
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    
    const seoData = {
      siteName: site.name,
      siteDescription: site.description,
      logo: site.logo,
      favicon: site.favicon,
      contact: site.contact,
      social: site.social,
    };
    
    res.json({ success: true, data: seoData });
  } catch (error) {
    console.error('Error fetching SEO settings:', error);
    res.status(500).json({ success: false, message: 'Error fetching SEO settings' });
  }
});

// Update SEO settings
router.put('/domain/:domain', authenticateToken, async (req, res) => {
  try {
    const { domain } = req.params;
    const site = await Site.findOneAndUpdate(
      { domain: domain.toLowerCase() },
      req.body,
      { new: true }
    );
    
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    
    res.json({ success: true, data: site });
  } catch (error) {
    console.error('Error updating SEO settings:', error);
    res.status(500).json({ success: false, message: 'Error updating SEO settings' });
  }
});

export default router;

