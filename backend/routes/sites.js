import express from 'express';
import Site from '../models/Site.js';
import { authenticateToken, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Get all sites
router.get('/', authenticateToken, async (req, res) => {
  try {
    const sites = await Site.find();
    res.json({ success: true, data: sites });
  } catch (error) {
    console.error('Error fetching sites:', error);
    res.status(500).json({ success: false, message: 'Error fetching sites' });
  }
});

// Get site by domain
router.get('/domain/:domain', async (req, res) => {
  try {
    const { domain } = req.params;
    const site = await Site.findOne({ domain: domain.toLowerCase() });
    
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    
    res.json({ success: true, data: site });
  } catch (error) {
    console.error('Error fetching site:', error);
    res.status(500).json({ success: false, message: 'Error fetching site' });
  }
});

// Create site
router.post('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const site = new Site(req.body);
    await site.save();
    res.status(201).json({ success: true, data: site });
  } catch (error) {
    console.error('Error creating site:', error);
    res.status(500).json({ success: false, message: 'Error creating site' });
  }
});

// Update site
router.put('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const site = await Site.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    res.json({ success: true, data: site });
  } catch (error) {
    console.error('Error updating site:', error);
    res.status(500).json({ success: false, message: 'Error updating site' });
  }
});

// Delete site
router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const site = await Site.findByIdAndDelete(req.params.id);
    if (!site) {
      return res.status(404).json({ success: false, message: 'Site not found' });
    }
    res.json({ success: true, message: 'Site deleted successfully' });
  } catch (error) {
    console.error('Error deleting site:', error);
    res.status(500).json({ success: false, message: 'Error deleting site' });
  }
});

export default router;

