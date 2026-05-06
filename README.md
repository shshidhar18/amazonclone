# 🛒 Amazon Clone - Full Stack MERN App

A complete Amazon clone built with **MongoDB, Express, React (Vite), Node.js** with JWT authentication.

---

## 📁 Project Structure

```
amazon-clone/
├── backend/
│   ├── middleware/       auth.js (JWT protect, adminOnly)
│   ├── models/           User.js, Product.js, Cart.js, Order.js
│   ├── routes/           auth.js, products.js, cart.js, orders.js, users.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── layout/   Navbar.jsx, Footer.jsx
    │   │   └── common/   ProductCard.jsx
    │   ├── context/      AuthContext.jsx, CartContext.jsx
    │   ├── pages/        HomePage, ProductList, ProductDetail, Cart,
    │   │                 Checkout, Orders, Profile, Wishlist, Admin, 404
    │   ├── utils/        api.js (axios + JWT interceptor)
    │   ├── styles/       global.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Setup Instructions

### Step 1: Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/amazon-clone
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
```

Start backend:
```bash
npm run dev
```
✅ Backend runs on http://localhost:5000

### Step 2: Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
✅ Frontend runs on http://localhost:5173

---

## 🔑 Features

| Feature | Details |
|---|---|
| **Auth** | JWT signup/login, protected routes, role-based access |
| **Products** | Search, filter by category/price/rating, sort, pagination |
| **Cart** | Add/remove/update quantity, real-time totals, GST calculation |
| **Orders** | 3-step checkout, order tracking, order history |
| **Wishlist** | Toggle products, view saved items |
| **Admin** | Dashboard with stats, manage products/orders/users |
| **Responsive** | Works on mobile, tablet, desktop |

---

## 🌐 API Endpoints

### Auth (`/api/auth`)
| Method | Route | Description |
|---|---|---|
| POST | /signup | Register user |
| POST | /login | Login user |
| GET | /me | Get current user |
| PUT | /update-profile | Update profile |
| PUT | /change-password | Change password |

### Products (`/api/products`)
| Method | Route | Description |
|---|---|---|
| GET | / | Get all products (filter/search/paginate) |
| GET | /featured | Get featured products |
| GET | /:id | Get single product |
| POST | / | Create product (Admin) |
| PUT | /:id | Update product (Admin) |
| DELETE | /:id | Delete product (Admin) |
| POST | /:id/review | Add review (Auth) |

### Cart (`/api/cart`) - Auth Required
| Method | Route | Description |
|---|---|---|
| GET | / | Get cart |
| POST | / | Add to cart |
| PUT | /:productId | Update quantity |
| DELETE | /:productId | Remove item |
| DELETE | / | Clear cart |

### Orders (`/api/orders`) - Auth Required
| Method | Route | Description |
|---|---|---|
| POST | / | Create order |
| GET | /my-orders | Get my orders |
| GET | /:id | Get order by ID |
| GET | / | Get all orders (Admin) |
| PUT | /:id/status | Update order status (Admin) |

### Users (`/api/users`) - Auth Required
| Method | Route | Description |
|---|---|---|
| POST | /wishlist/:productId | Toggle wishlist |
| GET | /wishlist | Get wishlist |
| POST | /address | Add address |
| GET | / | Get all users (Admin) |

---

## 👥 Team Division

| Student | Task |
|---|---|
| Student 1 | `HomePage.jsx`, `ProductListPage.jsx` |
| Student 2 | `ProductDetailPage.jsx` |
| Student 3 | `CartPage.jsx`, `CheckoutPage.jsx` |
| Student 4 | `backend/routes/auth.js`, `models/User.js` |
| Student 5 | `backend/routes/products.js`, `models/Product.js` |
| Student 6 | `backend/routes/cart.js`, `backend/routes/orders.js` |

---

## 🔐 Making First Admin User

After signup, go to MongoDB Atlas → your database → `users` collection → find your user → change `role` field from `"user"` to `"admin"` → save. Then login again.

---

## 🛠 Tech Stack

- **Frontend**: React 18, React Router v6, Axios, React Hot Toast, Vite
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT (jsonwebtoken), bcryptjs
