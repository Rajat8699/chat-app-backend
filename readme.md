I can’t push directly to your GitHub repo, but here’s a complete **README.md** you can copy-paste into your [chat-app-backend](https://github.com/Rajat8699/chat-app-backend) repo:

````markdown
# Chat App Backend

A **production-ready authentication backend** built with **Node.js, Express, and MongoDB**.  
Implements **JWT-based authentication**, **refresh token rotation**, and **secure cookie handling** to support modern frontend apps.

## Features
- User registration (signup)
- Login with email or username
- Access token + refresh token flow
- Auto-refresh of expired access tokens
- Secure cookie storage for refresh tokens
- Logout with session cleanup
- `me` endpoint to fetch current user

## Tech Stack
- **Node.js** + **Express**
- **MongoDB** + **Mongoose**
- **JWT** for authentication
- **bcryptjs** for password hashing
- **cookie-parser** for handling refresh tokens in cookies

## API Endpoints

| Method | Endpoint         | Description                | Auth Required |
|--------|-----------------|----------------------------|---------------|
| POST   | `/api/auth/signup` | Register a new user       | ❌            |
| POST   | `/api/auth/login`  | Login and get tokens      | ❌            |
| POST   | `/api/auth/refresh`| Refresh access token      | ❌ (cookie)   |
| GET    | `/api/auth/me`     | Get current logged user   | ✅            |
| POST   | `/api/auth/logout` | Logout and clear cookie   | ✅            |

## Setup

### 1. Clone repo
```bash
git clone https://github.com/Rajat8699/chat-app-backend.git
cd chat-app-backend
````

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Create a `.env` file:

```env
PORT=3001
MONGO_URI=mongodb://localhost:27017/chatapp
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
NODE_ENV=development
```

### 4. Run server

```bash
npm run dev
```

Server will run on `http://localhost:3001/api`.

## Example Login Flow

1. **Signup/Login** → returns `accessToken` + sets `refreshToken` cookie.
2. Use `accessToken` in `Authorization: Bearer <token>`.
3. When `accessToken` expires, call `/auth/refresh` → get new `accessToken`.
4. Logout clears refresh cookie.

---