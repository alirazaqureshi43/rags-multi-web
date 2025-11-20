import mongoose from 'mongoose';

const siteSchema = new mongoose.Schema({
  domain: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  logo: {
    type: String,
  },
  favicon: {
    type: String,
  },
  theme: {
    primaryColor: { type: String, default: '#0e2c58' },
    secondaryColor: { type: String, default: '#ffffff' },
  },
  contact: {
    phone: String,
    email: String,
    address: String,
    city: String,
    state: String,
    zip: String,
    country: { type: String, default: 'USA' },
  },
  social: {
    facebook: String,
    twitter: String,
    instagram: String,
    linkedin: String,
  },
  isActive: {
    type: Boolean,
    default: true,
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

siteSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Site = mongoose.models.Site || mongoose.model('Site', siteSchema);

export default Site;

