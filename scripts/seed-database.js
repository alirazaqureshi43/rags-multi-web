import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Site from '../backend/models/Site.js';
import User from '../backend/models/User.js';
import { connectToMongoDB, getTenantConnection } from '../backend/config/database.js';
import { createPageModel } from '../backend/models/Page.js';
import { createPostModel } from '../backend/models/Post.js';
import { createProductModel } from '../backend/models/Product.js';

// Get the directory of the current file
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables
dotenv.config({ path: join(__dirname, '..', '.env') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';

// Fake domains for development
const FAKE_DOMAINS = [
  {
    domain: 'localhost',
    name: 'My Rags - Local',
    description: 'The universal solution for all your cleaning needs',
    logo: '/logo-img.png',
    favicon: '/favicon.ico',
    contact: {
      phone: '1.888.335.6439',
      email: 'info@myrags.com',
      address: 'All Alabama Road',
      city: 'Brookshire',
      state: 'TX',
      zip: '77423',
      country: 'USA',
    },
  },
  {
    domain: 'demo1.local',
    name: 'Demo Site 1',
    description: 'Demo site for testing multi-tenant functionality',
    logo: '/logo-img.png',
    favicon: '/favicon.ico',
    contact: {
      phone: '1.800.123.4567',
      email: 'info@demo1.com',
      address: '123 Demo Street',
      city: 'Demo City',
      state: 'CA',
      zip: '90210',
      country: 'USA',
    },
  },
  {
    domain: 'demo2.local',
    name: 'Demo Site 2',
    description: 'Another demo site for testing',
    logo: '/logo-img.png',
    favicon: '/favicon.ico',
    contact: {
      phone: '1.800.987.6543',
      email: 'info@demo2.com',
      address: '456 Test Avenue',
      city: 'Test City',
      state: 'NY',
      zip: '10001',
      country: 'USA',
    },
  },
];

async function seedDatabase() {
  try {
    // Connect to main database
    await connectToMongoDB();
    console.log('✅ Connected to main MongoDB database');

    // Clear existing data
    await Site.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create sites
    const sites = [];
    for (const siteData of FAKE_DOMAINS) {
      const site = new Site(siteData);
      await site.save();
      sites.push(site);
      console.log(`✅ Created site: ${site.name} (${site.domain})`);
    }

    // Create admin user
    const adminUser = new User({
      email: 'admin@example.com',
      password: 'admin123', // Will be hashed by pre-save hook
      name: 'Admin User',
      role: 'admin',
      sites: sites.map(s => s._id),
    });
    await adminUser.save();
    console.log('✅ Created admin user: admin@example.com / admin123');

    // Seed tenant databases
    for (const site of sites) {
      await seedTenantDatabase(site.domain);
    }

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📝 Login credentials:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');
    console.log('\n🌐 Test domains:');
    FAKE_DOMAINS.forEach(d => {
      console.log(`   - ${d.domain}`);
    });

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\n✅ Database connection closed');
  }
}

async function seedTenantDatabase(domain) {
  try {
    const connection = await getTenantConnection(domain);
    console.log(`\n📦 Seeding tenant database for: ${domain}`);

    const Page = createPageModel(connection);
    const Post = createPostModel(connection);
    const Product = createProductModel(connection);

    // Clear existing data
    await Page.deleteMany({});
    await Post.deleteMany({});
    await Product.deleteMany({});

    // Create pages
    const pages = [
      {
        slug: 'about-us',
        title: 'About Us',
        content: '<h1>About Us</h1><p>This is the about us page content.</p>',
        excerpt: 'Learn more about our company',
        isPublished: true,
        seo: {
          metaTitle: 'About Us',
          metaDescription: 'Learn more about our company',
        },
      },
      {
        slug: 'contact-us',
        title: 'Contact Us',
        content: '<h1>Contact Us</h1><p>Get in touch with us.</p>',
        excerpt: 'Contact information',
        isPublished: true,
        seo: {
          metaTitle: 'Contact Us',
          metaDescription: 'Get in touch with us',
        },
      },
    ];

    for (const pageData of pages) {
      const page = new Page(pageData);
      await page.save();
      console.log(`  ✅ Created page: ${page.title}`);
    }

    // Create posts
    const posts = [
      {
        slug: 'exploring-the-magic-of-microfiber',
        title: 'Exploring the Magic of Microfiber',
        content: '<h1>Exploring the Magic of Microfiber</h1><p>Microfiber is amazing...</p>',
        excerpt: 'Discover the benefits of microfiber cleaning cloths',
        author: 'Brad Grossman',
        category: 'Industry News',
        tags: ['microfiber', 'cleaning'],
        isPublished: true,
        publishedAt: new Date('2025-05-13'),
        seo: {
          metaTitle: 'Exploring the Magic of Microfiber',
          metaDescription: 'Discover the benefits of microfiber cleaning cloths',
        },
      },
      {
        slug: 'recycling-old-clothes-into-rags',
        title: 'Can We Really Recycle Old Clothes Into New Rags?',
        content: '<h1>Can We Really Recycle Old Clothes Into New Rags?</h1><p>Yes, we can!</p>',
        excerpt: 'Learn about textile recycling',
        author: 'Brad Grossman',
        category: 'Tips & Guides',
        tags: ['recycling', 'environment'],
        isPublished: true,
        publishedAt: new Date('2025-04-21'),
        seo: {
          metaTitle: 'Can We Really Recycle Old Clothes Into New Rags?',
          metaDescription: 'Learn about textile recycling',
        },
      },
      {
        slug: 'best-cleaning-rags-for-schools',
        title: 'Best Cleaning Rags for Schools and School Districts',
        content: '<h1>Best Cleaning Rags for Schools</h1><p>Schools need quality rags...</p>',
        excerpt: 'Find the best cleaning solutions for schools',
        author: 'Brad Grossman',
        category: 'Product Updates',
        tags: ['schools', 'education'],
        isPublished: true,
        publishedAt: new Date('2025-03-16'),
        seo: {
          metaTitle: 'Best Cleaning Rags for Schools and School Districts',
          metaDescription: 'Find the best cleaning solutions for schools',
        },
      },
    ];

    for (const postData of posts) {
      const post = new Post(postData);
      await post.save();
      console.log(`  ✅ Created post: ${post.title}`);
    }

    // Create products
    const products = [
      {
        name: 'Industrial Shop Rags - Premium Cotton',
        slug: 'industrial-shop-rags-premium-cotton',
        description: 'High-quality cotton rags perfect for industrial cleaning and maintenance. Absorbent and durable for heavy-duty use.',
        shortDescription: 'Premium cotton rags for industrial use',
        price: 45.99,
        category: 'Industrial / Shop Rags',
        industry: 'Manufacturing',
        featuredImage: '/industrial-cleaning-materials.png',
        images: ['/industrial-cleaning-materials.png'],
        inStock: true,
        featured: true,
        features: [
          '100% cotton material',
          'Highly absorbent',
          'Perfect for grease and oil cleanup',
          'Reusable and washable',
        ],
        seo: {
          metaTitle: 'Industrial Shop Rags - Premium Cotton',
          metaDescription: 'High-quality cotton rags for industrial cleaning',
        },
      },
      {
        name: 'Colored Cotton Rags',
        slug: 'colored-cotton-rags',
        description: 'Colorful cotton rags perfect for various cleaning tasks.',
        shortDescription: 'Colorful cotton cleaning rags',
        price: 39.99,
        category: 'Cleaning Rags',
        industry: 'General',
        featuredImage: '/colorful-cleaning-rags-and-towels-pile.png',
        images: ['/colorful-cleaning-rags-and-towels-pile.png'],
        inStock: true,
        featured: true,
        seo: {
          metaTitle: 'Colored Cotton Rags',
          metaDescription: 'Colorful cotton rags for cleaning',
        },
      },
      {
        name: 'White Cotton Rags',
        slug: 'white-cotton-rags',
        description: 'White cotton rags for general cleaning purposes.',
        shortDescription: 'White cotton cleaning rags',
        price: 42.99,
        category: 'Cleaning Rags',
        industry: 'General',
        featuredImage: '/abstract-geometric-shapes.png',
        images: ['/abstract-geometric-shapes.png'],
        inStock: true,
        featured: false,
        seo: {
          metaTitle: 'White Cotton Rags',
          metaDescription: 'White cotton rags for cleaning',
        },
      },
      {
        name: 'Microfiber Cleaning Cloths',
        slug: 'microfiber-cleaning-cloths',
        description: 'Premium microfiber cloths for streak-free cleaning.',
        shortDescription: 'Microfiber cleaning cloths',
        price: 29.99,
        category: 'Microfiber',
        industry: 'General',
        featuredImage: '/microfiber-cleaning-cloths.png',
        images: ['/microfiber-cleaning-cloths.png'],
        inStock: true,
        featured: true,
        seo: {
          metaTitle: 'Microfiber Cleaning Cloths',
          metaDescription: 'Premium microfiber cloths for cleaning',
        },
      },
    ];

    for (const productData of products) {
      const product = new Product(productData);
      await product.save();
      console.log(`  ✅ Created product: ${product.name}`);
    }

    console.log(`✅ Completed seeding tenant database for: ${domain}`);
  } catch (error) {
    console.error(`❌ Error seeding tenant database for ${domain}:`, error);
  }
}

// Run seed
seedDatabase();
