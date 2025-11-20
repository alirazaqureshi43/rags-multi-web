# Multi-Tenant CMS System

A complete, production-ready CMS system built with Next.js, Express.js, and MongoDB that supports domain-based multi-tenant architecture.

## Features

- **Multi-Tenant Architecture**: Each domain has its own database, allowing complete isolation of content
- **Complete CMS**: Manage pages, posts, products, and SEO settings
- **Admin Dashboard**: Full-featured admin interface at `/admin`
- **Dynamic Content**: Frontend automatically fetches content based on the incoming domain
- **SEO Optimized**: Full SEO management with meta tags, OG data, and Twitter cards
- **Authentication**: Secure authentication system with JWT tokens

## Project Structure

```
my-rags-copy/
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/          # Next.js app directory
│   │   │   ├── admin/    # Admin dashboard
│   │   │   └── ...       # Public pages
│   │   ├── components/   # React components
│   │   └── lib/          # Utilities and API clients
│   └── public/           # Static assets
├── backend/              # Express.js backend API
│   ├── config/           # Database configuration
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   └── middleware/       # Express middleware
└── scripts/              # Utility scripts
    └── seed-database.js  # Database seeding script
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

   Or manually:
   ```bash
   npm install
   cd frontend && npm install
   cd ../backend && npm install
   ```

2. **Set up environment variables:**
   
   Create a `.env` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017
   BACKEND_PORT=5000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
   BACKEND_URL=http://localhost:5000
   ```

3. **Seed the database:**
   ```bash
   npm run seed
   ```

   This will create:
   - 3 demo sites (localhost, demo1.local, demo2.local)
   - Admin user (admin@example.com / admin123)
   - Sample pages, posts, and products for each site

### Running the Application

**Option 1: Run both frontend and backend together**
```bash
npm run dev:all
```

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
npm run dev:backend
```

Terminal 2 (Frontend):
```bash
npm run dev:frontend
```

### Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Dashboard**: http://localhost:3000/admin
- **Admin Login**: 
  - Email: `admin@example.com`
  - Password: `admin123`

## Multi-Tenant Setup

### How It Works

1. Each domain has its own MongoDB database
2. Domain is resolved from the request headers
3. Content is fetched from the domain-specific database
4. Site configuration is stored in the main database

### Development Domains

During development, the system uses these fake domains:
- `localhost` - Main development site
- `demo1.local` - Demo site 1
- `demo2.local` - Demo site 2

To test different domains locally, you can:
1. Add entries to `/etc/hosts`:
   ```
   127.0.0.1 demo1.local
   127.0.0.1 demo2.local
   ```
2. Access via `http://demo1.local:3000` or `http://demo2.local:3000`

### Production Setup

In production:
1. Each domain should point to your server
2. The system automatically resolves the domain from the request
3. Content is served from the domain-specific database

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Sites
- `GET /api/sites` - Get all sites (admin only)
- `GET /api/sites/domain/:domain` - Get site by domain
- `POST /api/sites` - Create site (admin only)
- `PUT /api/sites/:id` - Update site (admin only)
- `DELETE /api/sites/:id` - Delete site (admin only)

### Pages
- `GET /api/pages` - Get all pages (with `?published=true` for published only)
- `GET /api/pages/slug/:slug` - Get page by slug
- `GET /api/pages/:id` - Get page by ID (authenticated)
- `POST /api/pages` - Create page (authenticated)
- `PUT /api/pages/:id` - Update page (authenticated)
- `DELETE /api/pages/:id` - Delete page (authenticated)

### Posts
- `GET /api/posts` - Get all posts (with query params: `?published=true&category=...&limit=...`)
- `GET /api/posts/slug/:slug` - Get post by slug
- `GET /api/posts/:id` - Get post by ID (authenticated)
- `POST /api/posts` - Create post (authenticated)
- `PUT /api/posts/:id` - Update post (authenticated)
- `DELETE /api/posts/:id` - Delete post (authenticated)

### Products
- `GET /api/products` - Get all products (with query params: `?search=...&category=...&industry=...&featured=true&limit=...`)
- `GET /api/products/slug/:slug` - Get product by slug
- `GET /api/products/:id` - Get product by ID (authenticated)
- `POST /api/products` - Create product (authenticated)
- `PUT /api/products/:id` - Update product (authenticated)
- `DELETE /api/products/:id` - Delete product (authenticated)

### SEO
- `GET /api/seo/domain/:domain` - Get SEO settings for domain
- `PUT /api/seo/domain/:domain` - Update SEO settings (authenticated)

## Admin Dashboard

The admin dashboard provides a complete interface for managing content:

- **Dashboard** (`/admin`) - Overview of content statistics
- **Pages** (`/admin/pages`) - Manage pages
- **Posts** (`/admin/posts`) - Manage blog posts
- **Products** (`/admin/products`) - Manage products
- **Settings** (`/admin/settings`) - Configure site settings

## Database Structure

### Main Database (`cms_main`)
- `sites` - Site configurations
- `users` - User accounts

### Tenant Databases (`cms_<domain>`)
Each domain has its own database with:
- `pages` - Page content
- `posts` - Blog posts
- `products` - Product catalog

## SEO Features

Each content type (pages, posts, products) supports:
- Meta title and description
- Open Graph tags (title, description, image, type)
- Twitter Card tags
- Custom keywords

## Development

### Adding New Content Types

1. Create a Mongoose model in `backend/models/`
2. Create API routes in `backend/routes/`
3. Add admin pages in `frontend/src/app/admin/`
4. Update API client in `frontend/src/lib/api.js`

### Customizing the Frontend

The frontend automatically fetches content based on the domain. To customize:
1. Update components in `frontend/src/components/`
2. Modify pages in `frontend/src/app/`
3. Use the API client from `frontend/src/lib/api.js`

## Production Deployment

1. Set up MongoDB (Atlas recommended)
2. Configure environment variables
3. Build the frontend: `npm run build`
4. Start the backend: `npm run start:backend`
5. Start the frontend: `npm start`
6. Set up reverse proxy (nginx) for domain routing

## License

MIT

## Support

For issues and questions, please open an issue on the repository.
