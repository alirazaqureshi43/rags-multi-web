# Setup Instructions

## Quick Start

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Create `.env` file:**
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

4. **Start the application:**
   ```bash
   npm run dev:all
   ```

## Access Points

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Admin Dashboard: http://localhost:3000/admin
- Login: admin@example.com / admin123

## Project Structure

- `frontend/` - Next.js frontend application
- `backend/` - Express.js backend API
- `scripts/` - Utility scripts (seed database, etc.)

## Development Domains

The seed script creates 3 demo sites:
- `localhost` - Main development site
- `demo1.local` - Demo site 1
- `demo2.local` - Demo site 2

To test different domains locally, add to `/etc/hosts`:
```
127.0.0.1 demo1.local
127.0.0.1 demo2.local
```

Then access via `http://demo1.local:3000` or `http://demo2.local:3000`

