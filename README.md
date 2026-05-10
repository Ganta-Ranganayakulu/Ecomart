# ECOMART - Online Ordering System

ECOMART is a local commerce platform built with MongoDB, Express.js, React.js, and Node.js. The backend follows an MVC structure with models, controllers, routes, middleware, and configuration separated clearly. The frontend is built with React.

## Features

- Role-based authentication for customer, shop owner, and admin users
- JWT security and bcrypt password hashing
- Customer product catalog, cart, checkout, and order history
- Shop owner dashboard for shop profile, product CRUD, and order fulfillment
- Admin dashboard for users, shop approvals, and platform overview
- MongoDB schemas for users, shops, products, and orders

## Setup

1. Install dependencies:


npm run install-all

2. Create `server/.env` from `server/.env.example` and set MongoDB details.

3. Seed demo data:

npm run seed


4. Start both apps:

```bash
npm run dev
```


