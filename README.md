<<<<<<< HEAD
# E-Commerce App — Phase 1: Authentication System (MERN)

This is Phase 1 of the full e-commerce build. It contains a complete,
working authentication system: register, login, JWT auth, password
hashing, and protected routes. No product catalog, cart, or admin
features yet — those come in later phases.

## Folder Structure

```
ecommerce-auth/
├── server/                 # Node.js + Express backend
│   ├── config/
│   │   ├── db.js               # MongoDB connection
│   │   └── generateToken.js    # JWT signing helper
│   ├── controllers/
│   │   └── authController.js   # register / login / getMe logic
│   ├── middleware/
│   │   └── authMiddleware.js   # protect + admin route guards
│   ├── models/
│   │   └── User.js             # Mongoose User schema + bcrypt hooks
│   ├── routes/
│   │   ├── authRoutes.js       # /api/auth/*
│   │   └── protectedRoutes.js  # example protected endpoints
│   ├── .env.example
│   ├── package.json
│   └── server.js               # app entry point
│
└── client/                 # React (Vite) frontend
    ├── src/
    │   ├── api/
    │   │   └── axios.js         # axios instance, auto-attaches JWT
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # global auth state (user, login, logout)
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── DashboardPage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    └── vite.config.js
```

## Prerequisites

- Node.js 18+ installed
- MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** a MongoDB
  Atlas connection string

## Setup & Run

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
```

Open `.env` and set:
- `MONGO_URI` — your local or Atlas connection string
- `JWT_SECRET` — any long random string (used to sign tokens)

Start the server:

```bash
npm run dev
```

You should see:
```
MongoDB Connected: ...
Server running on port 5000
```

### 2. Frontend

In a **new terminal**:

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## How It Works

1. **Register** (`/register`) — Sends `name`, `email`, `password`,
   `confirmPassword` to `POST /api/auth/register`. Backend validates,
   hashes the password with bcrypt, saves the user, and returns a JWT.
2. **Login** (`/login`) — Sends `email`, `password` to
   `POST /api/auth/login`. Backend compares the hashed password and
   returns a JWT on success.
3. **Token storage** — The JWT + user info is stored in
   `localStorage` under `authUser` and loaded into React context on
   app start.
4. **Protected routes (frontend)** — `/dashboard` is wrapped in
   `<ProtectedRoute>`, which redirects to `/login` if no user is
   logged in.
5. **Protected routes (backend)** — Any request to
   `/api/protected/*` or `/api/auth/me` must include
   `Authorization: Bearer <token>`. The `protect` middleware verifies
   the token and attaches the user to `req.user`.
6. **Admin-only routes** — `protect` + `admin` middleware combo (see
   `/api/protected/admin-only`) restricts access by `role`.

## Testing the API Directly (optional)

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","password":"password123","confirmPassword":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"password123"}'

# Access a protected route (replace TOKEN)
curl http://localhost:5000/api/protected/dashboard \
  -H "Authorization: Bearer TOKEN"
```

## What's Next (future phases — not built yet)

- Phase 2: Product catalog (browse, search, filter, sort)
- Phase 3: Shopping cart
- Phase 4: Checkout & orders
- Phase 5: Admin dashboard
- Premium UI polish (glassmorphism, Framer Motion animations)

Let me know when you're ready and I'll build the next phase.
=======
# buynest-ecommerce
>>>>>>> 643ce7365dd1c90af80ec559ce39460a6c912a06
