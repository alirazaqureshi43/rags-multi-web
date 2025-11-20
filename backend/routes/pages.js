import express from 'express';
import { resolveTenant } from '../middleware/tenant.js';
import { authenticateToken } from '../middleware/auth.js';
import { createPageModel } from '../models/Page.js';

const router = express.Router();

// Apply tenant resolution middleware
router.use(resolveTenant);

// Get all pages
router.get('/', async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const { published } = req.query;
    
    const query = {};
    if (published === 'true') {
      query.isPublished = true;
    }
    
    const pages = await Page.find(query).sort({ createdAt: -1 });
    res.json({ success: true, data: pages });
  } catch (error) {
    console.error('Error fetching pages:', error);
    res.status(500).json({ success: false, message: 'Error fetching pages' });
  }
});

// Get page by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const page = await Page.findOne({ slug: req.params.slug, isPublished: true });
    
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found' });
    }
    
    res.json({ success: true, data: page });
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({ success: false, message: 'Error fetching page' });
  }
});

// Get page by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const page = await Page.findById(req.params.id);
    
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found' });
    }
    
    res.json({ success: true, data: page });
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({ success: false, message: 'Error fetching page' });
  }
});

// Create page
router.post('/', authenticateToken, async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const page = new Page(req.body);
    await page.save();
    res.status(201).json({ success: true, data: page });
  } catch (error) {
    console.error('Error creating page:', error);
    res.status(500).json({ success: false, message: 'Error creating page' });
  }
});

// Update page
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const page = await Page.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found' });
    }
    
    res.json({ success: true, data: page });
  } catch (error) {
    console.error('Error updating page:', error);
    res.status(500).json({ success: false, message: 'Error updating page' });
  }
});

// Delete page
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const Page = createPageModel(req.tenantConnection);
    const page = await Page.findByIdAndDelete(req.params.id);
    
    if (!page) {
      return res.status(404).json({ success: false, message: 'Page not found' });
    }
    
    res.json({ success: true, message: 'Page deleted successfully' });
  } catch (error) {
    console.error('Error deleting page:', error);
    res.status(500).json({ success: false, message: 'Error deleting page' });
  }
});

export default router;

