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

## Deploy online (one Render service + MongoDB Atlas)

The backend API and React website run from the same Render Web Service and URL. The free Render service may sleep after inactivity, so its first request after a while can take a little longer.

### Before you start

1. Create a free MongoDB Atlas account and database cluster.
2. In Atlas, create a database user with a strong, unique password. Add `0.0.0.0/0` to the project's IP Access List so Render's changing server addresses can connect.
3. In Atlas, open the cluster's **Connect** → **Drivers**, choose **Node.js**, and copy the connection string. Replace its username/password placeholders and add `/edunexus` before any `?` options. Keep this string private.

### Configure Render

1. In Render, create a **Web Service** connected to `xboxmash2/BACKEND_CAPSTONE`, branch `main`.
2. Leave **Root Directory** blank so the build can access both `server/` and `client/`.
3. Set **Build Command** to `npm --prefix server install && npm --prefix client install && npm --prefix client run build`.
4. Set **Start Command** to `npm --prefix server start`.
5. Add environment variables `MONGO_URI` (the Atlas connection string) and `JWT_SECRET` (a long random secret). Do not commit these values to GitHub.
6. Deploy. Visit your Render service URL for the website; the API health check is at `/api/health`.

The production frontend calls the API at `/api` on the same host, so a separate Static Site and `VITE_API_URL` setting are not needed.

### Update an existing API-only Render service

If the service already exists with **Root Directory** set to `server`, clear that field. Use the build and start commands above, save, and redeploy. Keep the existing `MONGO_URI` and `JWT_SECRET` environment variables.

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
