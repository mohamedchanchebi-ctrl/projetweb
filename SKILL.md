# 🧠 SKILL.md — E-Commerce Project Reference
> **AI Instructions:** If you feel lost, confused, or unsure about what to build next — STOP and re-read this file from the top. This is the single source of truth for this project.

---

## 📌 Project Overview

**What we are building:**
A mid-level e-commerce website with a modern dark 3D design.

**Tech Stack:**
- Frontend: HTML, CSS, Vanilla JavaScript (NO React, NO Vue, NO frameworks)
- Backend: Node.js with Express.js
- Data: JSON files (NO database)
- 3D Effects: Pure CSS (`perspective`, `transform`, `rotateX/Y`) or Three.js for background only

---

## 🗂️ Folder Structure

```
/project
├── /public
│   ├── /css
│   │   └── style.css          ← Global styles, variables, resets
│   ├── /js
│   │   ├── main.js            ← Shared JS (navbar, cart badge, etc.)
│   │   ├── shop.js            ← Filter + render products
│   │   ├── product.js         ← Single product page logic
│   │   └── cart.js            ← Cart logic (localStorage)
│   └── /images                ← Product images and assets
├── /views
│   ├── index.html             ← Home page
│   ├── shop.html              ← All products page
│   ├── product.html           ← Single product detail page
│   ├── cart.html              ← Cart page
│   ├── checkout.html          ← Checkout form page
│   ├── login.html             ← Login page
│   └── register.html          ← Register page
├── /data
│   ├── products.json          ← All product data
│   └── users.json             ← Registered users (hashed passwords)
├── /routes
│   ├── products.js            ← GET /api/products, GET /api/products/:id
│   └── auth.js                ← POST /api/register, POST /api/login
├── server.js                  ← Main Express server entry point
└── package.json
```

---

## 🎨 Design Rules (NEVER break these)

| Rule | Value |
|------|-------|
| Theme | Dark — background `#0a0a0f` or `#0d0d1a` |
| Accent color | Gold `#f5c518` or Purple `#7c3aed` |
| Card style | Glassmorphism — `backdrop-filter: blur(10px)`, semi-transparent bg |
| Font | Poppins or Inter from Google Fonts |
| 3D effect | CSS `perspective` + `rotateX/Y` on hover for product cards |
| Animations | Smooth `transition: all 0.3s ease` everywhere |
| Border radius | Rounded — `12px` to `20px` |
| Responsive | Mobile-friendly always (use flexbox/grid) |

**CSS Variables to always use:**
```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121f;
  --bg-card: rgba(255, 255, 255, 0.05);
  --accent: #f5c518;
  --accent-hover: #e6b800;
  --text-primary: #ffffff;
  --text-secondary: #a0a0b0;
  --border: rgba(255, 255, 255, 0.1);
  --shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
  --radius: 16px;
}
```

---

## 📄 Pages — What Each Page Does

### 1. `index.html` — Home Page
- Hero section with 3D floating product or animated text
- Featured products section (6 cards)
- Categories section (grid of category cards)
- Simple footer

### 2. `shop.html` — Shop / All Products
- Filter bar (by category: All, Electronics, Clothing, etc.)
- Product grid (3 columns desktop, 2 tablet, 1 mobile)
- Each card: image, name, price, "Add to Cart" button, 3D hover effect

### 3. `product.html` — Single Product
- Large product image
- Product name, price, description
- Quantity selector
- "Add to Cart" button
- Related products (optional)

### 4. `cart.html` — Shopping Cart
- List of added items (image, name, price, quantity)
- Remove item button
- Total price calculation
- "Proceed to Checkout" button
- Cart stored in `localStorage`

### 5. `checkout.html` — Checkout Form
- Form fields: Name, Email, Address, City, ZIP
- Payment fields: Card Number, Expiry, CVV (fake, no real payment)
- Order summary on the side
- "Place Order" button → shows success message

### 6. `login.html` & `register.html`
- Clean centered form with glassmorphism card
- Calls Node.js API to register/login
- Stores session in `localStorage` (token or username)

---

## ⚙️ Backend API Routes

| Method | Route | What it does |
|--------|-------|--------------|
| GET | `/api/products` | Returns all products from products.json |
| GET | `/api/products/:id` | Returns one product by ID |
| GET | `/api/products?category=X` | Returns products filtered by category |
| POST | `/api/auth/register` | Saves new user to users.json |
| POST | `/api/auth/login` | Checks credentials, returns success/token |

---

## 🛒 Cart Logic (Frontend Only)

- Cart is stored in `localStorage` as JSON array
- Each item: `{ id, name, price, image, quantity }`
- Functions needed:
  - `addToCart(product)` — add or increment quantity
  - `removeFromCart(id)` — remove item
  - `getCart()` — returns array
  - `getCartCount()` — total number of items
  - `getCartTotal()` — total price
- Cart badge in navbar updates on every page load

---

## 📦 products.json Format

```json
[
  {
    "id": 1,
    "name": "Product Name",
    "price": 99.99,
    "category": "Electronics",
    "image": "/images/product1.jpg",
    "description": "Short product description here.",
    "stock": 15,
    "rating": 4.5
  }
]
```

---

## 👤 users.json Format

```json
[
  {
    "id": 1,
    "username": "john",
    "email": "john@email.com",
    "password": "hashed_password_here"
  }
]
```

---

## 🚀 server.js Basics

```js
const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

// Serve HTML pages
app.get('/', (req, res) => res.sendFile(__dirname + '/views/index.html'));

// API routes
app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
```

---

## ✅ Build Order (Follow This Sequence)

1. Set up `server.js` and `package.json`
2. Create `products.json` with 8–10 sample products
3. Create `routes/products.js` API
4. Build `style.css` with all variables and base styles
5. Build `index.html` (Home page)
6. Build `shop.html` + `shop.js` (filter + render)
7. Build `product.html` + `product.js`
8. Build `cart.html` + `cart.js`
9. Build `checkout.html`
10. Build `login.html` + `register.html` + `routes/auth.js`
11. Add 3D effects and polish animations last

---

## ⚠️ Rules for the AI

- **NEVER** use React, Vue, Angular, or any JS framework
- **NEVER** use a real database — only JSON files
- **NEVER** remove the dark theme or glassmorphism design
- **ALWAYS** keep CSS variables consistent across all pages
- **ALWAYS** include the navbar and footer on every page
- **ALWAYS** make sure the cart badge updates on page load
- If unsure what page to build next → follow the **Build Order** above
- If design feels off → go back to **Design Rules** section
- If API is broken → check the **Backend API Routes** table
- **WHEN LOST → Re-read this file from the top**

---

*Last updated: Project kickoff — E-Commerce Site with HTML, CSS, JS & Node.js*
