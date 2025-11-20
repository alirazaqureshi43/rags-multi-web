import express from 'express';
import { resolveTenant } from '../middleware/tenant.js';
import { authenticateToken } from '../middleware/auth.js';
import { createPostModel } from '../models/Post.js';

const router = express.Router();

// Apply tenant resolution middleware
router.use(resolveTenant);

// Get all posts
router.get('/', async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const { published, category, limit } = req.query;
    
    const query = {};
    if (published === 'true') {
      query.isPublished = true;
    }
    if (category) {
      query.category = category;
    }
    
    let postsQuery = Post.find(query).sort({ publishedAt: -1 });
    
    if (limit) {
      postsQuery = postsQuery.limit(parseInt(limit));
    }
    
    const posts = await postsQuery;
    res.json({ success: true, data: posts });
  } catch (error) {
    console.error('Error fetching posts:', error);
    res.status(500).json({ success: false, message: 'Error fetching posts' });
  }
});

// Get post by slug
router.get('/slug/:slug', async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const post = await Post.findOne({ slug: req.params.slug, isPublished: true });
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    
    // Increment views
    post.views += 1;
    await post.save();
    
    res.json({ success: true, data: post });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ success: false, message: 'Error fetching post' });
  }
});

// Get post by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const post = await Post.findById(req.params.id);
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    
    res.json({ success: true, data: post });
  } catch (error) {
    console.error('Error fetching post:', error);
    res.status(500).json({ success: false, message: 'Error fetching post' });
  }
});

// Create post
router.post('/', authenticateToken, async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const post = new Post(req.body);
    await post.save();
    res.status(201).json({ success: true, data: post });
  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ success: false, message: 'Error creating post' });
  }
});

// Update post
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    
    res.json({ success: true, data: post });
  } catch (error) {
    console.error('Error updating post:', error);
    res.status(500).json({ success: false, message: 'Error updating post' });
  }
});

// Delete post
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const Post = createPostModel(req.tenantConnection);
    const post = await Post.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }
    
    res.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Error deleting post:', error);
    res.status(500).json({ success: false, message: 'Error deleting post' });
  }
});

export default router;

