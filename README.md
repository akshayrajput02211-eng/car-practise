# Aeros — Premium Car Configurator & Dummy E-Commerce

A full-stack web app where users sign up, get free coins, customize a car's colors (body, wheels, etc.), buy it with their coin wallet, and sell it back. Built as a learning project to practice the MERN stack, JWT auth, and a 3D product configurator.

## Tech Stack

**Backend**
- Node.js + Express.js
- MongoDB (Mongoose)
- JWT authentication
- bcrypt for password hashing

**Frontend**
- Next.js (App Router) + TypeScript
- Tailwind CSS
- Zustand (state management)
- Axios
- React Three Fiber / Three.js (3D car viewer)

## Project Structure

```
car-practise/
├── car-ecommerce-backend/    # Express API
└── car-ecommerce-frontend/   # Next.js app
```

## Features

- User signup/login with JWT
- Wallet system — free coins on signup
- Earn more coins by watching a (simulated) ad or claiming a daily bonus
- Browse cars and customize colors per part (body, wheels, etc.)
- Buy a car using wallet coins
- Sell an owned car back for a partial refund
- "My Garage" — view all currently owned cars
- Admin dashboard — add/edit/deactivate cars

## Getting Started

### Backend

```bash
cd car-ecommerce-backend
npm install
```

Create a `.env` file:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d
```

```bash
npm run dev
```

### Frontend

```bash
cd car-ecommerce-frontend
npm install
```

Create a `.env.local` file:
```
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Status

Work in progress — built step by step while learning the full request/response flow, authentication, and 3D rendering with Three.js.
