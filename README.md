# ⚡ Kings Spark — Next.js Full Stack Restaurant App

MongoDB + Cloudinary + Light Blue & White Theme

## Quick Start
1. cp .env.example .env.local  (fill in your MongoDB + Cloudinary credentials)
2. npm install
3. npm run dev
4. Visit http://localhost:3000/api/seed  (POST request to seed the DB once)
5. Open http://localhost:3000

## Routes
- /                    Landing page
- /menu/[tableId]      Customer food menu
- /menu/bar/[tableId]  Bar menu
- /menu/cart/[tableId] Cart & checkout
- /admin               Admin dashboard
- /admin/orders        Live orders + bill print
- /admin/tables        Table management
- /admin/menu          Menu CRUD + Cloudinary upload
- /admin/history       Full order history

See .env.example for all required environment variables.
