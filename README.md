# Sri Amar Crackers — Full-Stack E-Commerce Platform

> **Celebrate Every Moment with Brighter Joy!**  
> **Sivakasi • The Crackers Capital of India**  
> **50% Special Offer • All India Delivery**

A modern, mobile-first, production-ready full-stack e-commerce website built for **Sri Amar Crackers**, Sivakasi, Tamil Nadu.

- **Live Website:** [https://sri-amar-cracker.vercel.app/](https://sri-amar-cracker.vercel.app/)
- **GitHub Repository:** [https://github.com/Pandeeswari-gif/Sri-Amar-Cracker](https://github.com/Pandeeswari-gif/Sri-Amar-Cracker)

---

## Brand & Contact Information

- **Phone:** `7094183836`
- **Email:** `amargobi64@gmail.com`
- **Address:** Sivakasi Mainroad, Thayilpatti, Sivakasi - 626126, Tamil Nadu, India
- **Closing Motto:** *Let Happiness Sparkle Always!*

---

## Key Features & Catalog Scope

- **117 Verified Catalog Products** across **19 Categories** plus **6 Official Combo Packs** (`21 Item`, `35 Item`, `45 Item`, `55 Item`, `Family Combo Pack`, `Kids Combo Pack`).
- Preserves exact pricing (`CALL FOR PRICE` for `15 SHOT RIDER` and `25 SHOT RIDER`, `NET NET RATE` for Special Gift Boxes, and verified 50% special offer rates).
- **Modern Fireworks Theme:** Deep midnight navy blue, obsidian black, golden yellow, orange, and crisp white UI with high-resolution fireworks imagery and subtle Framer Motion transitions.
- **Interactive Shopping Experience:** Instant search, 19-category filtering, price range slider, interactive popular-product tabs, quantity controls, shopping cart with persistence, wishlist, product reviews, coupon validation, COD & WhatsApp order support, order tracking timeline, and back-to-top navigation.
- **Admin Control Center:** Store analytics dashboard, product/inventory CRUD, and order fulfillment status updates.
- **English-Only Content:** Consistent, clear English throughout all pages, buttons, navigation, forms, and API responses.

---

## Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6, Axios, Framer Motion, Lucide React, Canvas Confetti |
| **Backend** | Node.js, Express.js, REST API, JWT Authentication, bcryptjs, Helmet, CORS, Rate Limiting |
| **Database** | MongoDB & Mongoose (MongoDB Atlas ready with local/in-memory fallback) |
| **Deployment** | Vercel (Frontend SPA), Render/Railway (Backend API), MongoDB Atlas |

---

## Local Development Setup

### 1. Backend Setup
```bash
cd backend
npm install
npm run seed
npm run verify
npm start
```
Backend runs on `http://localhost:5000` (health check at `/api/health`).

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on `http://localhost:5173` and proxies `/api` requests to the backend.

---

## Production Build & Deployment

### Verify Frontend Build Locally
```bash
cd frontend
npm run build
```

### Push Updates to GitHub (`main` branch) & Trigger Vercel Auto-Deploy
```bash
git status
git add .
git commit -m "Redesign Sri Amar Crackers homepage and UI with navy-gold theme and English-only content"
git push origin main
```

Once pushed to `main`, Vercel automatically builds and deploys the updated `frontend/` directory to [https://sri-amar-cracker.vercel.app/](https://sri-amar-cracker.vercel.app/).

---

*Let Happiness Sparkle Always!*
