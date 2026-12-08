# EduNexus – MERN Learning Management System

An original capstone starter application built with MongoDB, Express, React and Node.js.

## Requirements
- Node.js 18+
- MongoDB local instance or MongoDB Atlas
- npm

## Folder structure
- `server/` Express REST API, MongoDB models, JWT authentication and role-based authorization
- `client/` React + Vite frontend

## Run locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env
# Set MONGO_URI and JWT_SECRET in .env
npm run dev
```
The API runs at `http://localhost:5000`.

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
Open the Vite URL (normally `http://localhost:5173`).

## Deploy online (Render + MongoDB Atlas)

The app is deployed as two Render services: a Web Service for the API and a Static Site for the website. The free Render API service may sleep after inactivity, so its first request after a while can take a little longer.

### Before you start

1. Create a free MongoDB Atlas account and database cluster.
2. In Atlas, create a database user with a strong, unique password. Add a network access rule for `0.0.0.0/0` so Render's changing server addresses can connect.
3. In Atlas, open the cluster's **Connect** → **Drivers**, choose **Node.js**, and copy the connection string. Replace its username/password placeholders and add `/edunexus` before any `?` options. Keep this string private.

### Deploy the API

1. Sign in to Render using the GitHub account that can access this repository.
2. Choose **New Web Service**, connect `xboxmash2/BACKEND_CAPSTONE`, and select the `main` branch.
3. Set **Name** to `edunexus-api`, **Root Directory** to `server`, **Build Command** to `npm install`, and **Start Command** to `npm start`.
4. Add these environment variables:
   - `MONGO_URI`: the Atlas connection string
   - `JWT_SECRET`: a long, random secret
   - `CLIENT_URL`: `https://edunexus-app.onrender.com`
5. Create the service and wait for it to deploy.

### Deploy the website

1. In Render, choose **New Static Site** and connect the same repository and `main` branch.
2. Set **Name** to `edunexus-app`, **Root Directory** to `client`, **Build Command** to `npm install && npm run build`, and **Publish Directory** to `dist`.
3. Add the environment variable `VITE_API_URL` with value `https://edunexus-api.onrender.com/api`.
4. Add a rewrite rule from `/*` to `/index.html` so frontend routes work after refreshing the page, then create the site.

If either service name is unavailable and you choose a different one, update the corresponding `CLIENT_URL` or `VITE_API_URL` value to match its Render URL. Never share or commit database credentials or JWT secrets.

The API health check is at `https://edunexus-api.onrender.com/api/health`.

## First admin account
Register normally, then promote your account in MongoDB:
```js
db.users.updateOne({ email: "your@email.com" }, { $set: { role: "admin" } })
```
Never expose database credentials or JWT secrets in frontend code.

## Main API routes
- `/api/auth` – register, login, current user, profile, password
- `/api/courses` – catalogue, course details, create/update/publish
- `/api/enrollments` – enrol and list enrolled courses
- `/api/lessons` – lesson completion and course progress
- `/api/assignments` – assignment creation, submissions and grading
- `/api/quizzes` – quiz creation, attempts and results
- `/api/notifications` – user notifications
- `/api/admin` – platform overview, user management, category management

## Notes
This is a complete educational capstone foundation with working core workflows. Before public production deployment, add cloud file storage (for example S3/Cloudinary), email verification, password-reset email delivery, rate limiting, audit logging, automated tests, backups and deployment secrets. File/resource URLs can currently be supplied as links or text; the API does not store uploaded binaries.
