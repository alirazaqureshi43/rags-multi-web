import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectToMongoDB } from './config/database.js';
import siteRoutes from './routes/sites.js';
import pageRoutes from './routes/pages.js';
import postRoutes from './routes/posts.js';
import productRoutes from './routes/products.js';
import seoRoutes from './routes/seo.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectToMongoDB();

// Routes
app.use('/api/sites', siteRoutes);
app.use('/api/pages', pageRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/products', productRoutes);
app.use('/api/seo', seoRoutes);
app.use('/api/auth', authRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend API is running' });
});

app.listen(PORT, () => {
  console.log(`Backend server running on port ${PORT}`);
});

