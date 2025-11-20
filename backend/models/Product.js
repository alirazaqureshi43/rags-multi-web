import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  shortDescription: {
    type: String,
  },
  price: {
    type: Number,
  },
  compareAtPrice: {
    type: Number,
  },
  sku: {
    type: String,
  },
  category: {
    type: String,
  },
  industry: {
    type: String,
  },
  images: [String],
  featuredImage: {
    type: String,
  },
  inStock: {
    type: Boolean,
    default: true,
  },
  stockQuantity: {
    type: Number,
  },
  featured: {
    type: Boolean,
    default: false,
  },
  specifications: {
    type: Map,
    of: String,
  },
  features: [String],
  seo: {
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    ogTitle: String,
    ogDescription: String,
    ogImage: String,
    ogType: { type: String, default: 'product' },
    twitterCard: { type: String, default: 'summary_large_image' },
    twitterTitle: String,
    twitterDescription: String,
    twitterImage: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

productSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

productSchema.index({ slug: 1 });
productSchema.index({ category: 1 });
productSchema.index({ industry: 1 });
productSchema.index({ featured: 1 });
productSchema.index({ name: 'text', description: 'text' });

export const createProductModel = (connection) => {
  if (connection.models.Product) {
    return connection.models.Product;
  }
  return connection.model('Product', productSchema);
};

