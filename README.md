# Authentication System

A full-stack authentication app built with NestJS, MongoDB, React, and TypeScript. It includes user signup/login, JWT authentication with HTTP-only cookies, rate limiting, and API documentation.

## What's Inside

**Security:** JWT tokens in HTTP-only cookies, bcrypt password hashing, rate limiting, and input validation on both ends.

**Frontend:** React with TypeScript, Redux Toolkit for state, Material UI + Tailwind for styling, and form validation with React Hook Form and Yup.

**Backend:** NestJS with MongoDB, Swagger API docs, Winston logging, and proper error handling.

## Prerequisites

You'll need these installed:

- Node.js (v18+)
- MongoDB (v5.0+)
- npm or yarn

## Getting Started

**1. Install Dependencies**

```bash
# Backend
cd server
npm install

# Frontend
cd client
npm install
```

**2. Setup Environment Variables**

Copy `.env.example` to `.env` in both `server` and `client` folders, then update the values:

**server/.env:**

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/auth-app
JWT_SECRET=change-this-to-something-secure
JWT_EXPIRES_IN=1d
COOKIE_SECRET=another-secure-secret
FRONTEND_URL=http://localhost:5173
```

**client/.env:**

```env
VITE_BACKEND_BASE_URL=http://localhost:3000
```

**3. Start the Servers**

```bash
# Backend (in server folder)
npm run start:dev

# Frontend (in client folder)
npm run dev
```

Backend runs at `http://localhost:3000` and frontend at `http://localhost:5173`.

Check out the Swagger docs at `http://localhost:3000/api/docs` to see all available endpoints.

## Tech Stack

**Backend:** NestJS, MongoDB (Mongoose), TypeScript, JWT, Bcrypt, Winston (logging), Swagger (API docs), Throttler (rate limiting)

**Frontend:** React, TypeScript, Redux Toolkit, React Router, Material UI, Tailwind CSS, Axios, React Hook Form, Yup

## Security

- JWT tokens in HTTP-only cookies (JavaScript can't access them)
- Passwords hashed with bcrypt
- Rate limiting: 3 req/min for signup, 5 req/min for login
- Input validation on both client and server
- CORS configured for specific origins only
