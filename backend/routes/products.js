import express from 'express';
import { resolveTenant } from '../middleware/tenant.js';
import { authenticateToken } from '../middleware/auth.js';
import { createProductModel } from '../models/Product.js';

const router = express.Router();

// Apply tenant resolution middleware
router.use(resolveTenant);

// Get all products
router.get('/', async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const { search, category, industry, featured, limit } = req.query;
    
    const query = {};
    
    if (search) {
      query.$text = { $search: search };
    }
    if (category) {
      query.category = category;
    }
    if (industry) {
      query.industry = industry;
    }
    if (featured === 'true') {
      query.featured = true;
    }
    
    let productsQuery = Product.find(query);
    
    if (limit) {
      productsQuery = productsQuery.limit(parseInt(limit));
    }
    
    const products = await productsQuery.sort({ createdAt: -1 });
    console.log('products', products);
    res.json({ success: true, data: products });
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ success: false, message: 'Error fetching products' });
  }
});

// Get product by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const product = await Product.findOne({ slug: req.params.slug });
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ success: false, message: 'Error fetching product' });
  }
});

// Get product by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const product = await Product.findById(req.params.id);
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ success: false, message: 'Error fetching product' });
  }
});

// Create product
router.post('/', authenticateToken, async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const product = new Product(req.body);
    await product.save();
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ success: false, message: 'Error creating product' });
  }
});

// Update product
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, data: product });
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ success: false, message: 'Error updating product' });
  }
});

// Delete product
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const Product = createProductModel(req.tenantConnection);
    const product = await Product.findByIdAndDelete(req.params.id);
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    
    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ success: false, message: 'Error deleting product' });
  }
});

export default router;

