import mongoose from 'mongoose';

const postSchema = new mongoose.Schema({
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
  author: {
    type: String,
    default: 'Admin',
  },
  category: {
    type: String,
  },
  tags: [String],
  isPublished: {
    type: Boolean,
    default: false,
  },
  publishedAt: {
    type: Date,
  },
  views: {
    type: Number,
    default: 0,
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
    metaKeywords: [String],
    ogTitle: String,
    ogDescription: String,
    ogImage: String,
    ogType: { type: String, default: 'article' },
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

postSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.isPublished && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  next();
});

postSchema.index({ slug: 1 });
postSchema.index({ isPublished: 1 });
postSchema.index({ publishedAt: -1 });
postSchema.index({ category: 1 });

export const createPostModel = (connection) => {
  if (connection.models.Post) {
    return connection.models.Post;
  }
  return connection.model('Post', postSchema);
};

