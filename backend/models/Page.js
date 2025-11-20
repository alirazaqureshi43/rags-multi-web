import mongoose from 'mongoose';

const pageSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    default: '',
  },
  excerpt: {
    type: String,
  },
  featuredImage: {
    type: String,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  publishedAt: {
    type: Date,
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    ogTitle: String,
    ogDescription: String,
    ogImage: String,
    ogType: { type: String, default: 'website' },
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

pageSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

pageSchema.index({ slug: 1 });
pageSchema.index({ isPublished: 1 });

export const createPageModel = (connection) => {
  if (connection.models.Page) {
    return connection.models.Page;
  }
  return connection.model('Page', pageSchema);
};

