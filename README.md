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

The included `render.yaml` sets up the API and website as two Render services. The free Render API service may go to sleep after inactivity, so its first request after a while can take a little longer.

### Before you start

1. Put this project in a GitHub repository that you can access from Render. Render deploys from GitHub; it cannot deploy files that only exist on your computer.
2. Create a free MongoDB Atlas account and a database cluster.
3. In Atlas, create a database user with a password, then add a network access rule allowing connections from `0.0.0.0/0`. Use a strong database password and do not reuse your personal password. This network rule allows Render's changing server addresses to connect; protect access with the database username and password.
4. In Atlas, choose **Connect** → **Drivers** and copy the connection string. Replace `<password>` with the database user's password and add `/edunexus` before any `?` options. Keep this connection string private.

### Deploy

1. Sign in to Render using the GitHub account that contains this project.
2. Choose **New** → **Blueprint**, select the project repository, and let Render read `render.yaml`.
3. When prompted, enter the Atlas connection string for `MONGO_URI`. Render generates `JWT_SECRET` automatically. Do not put either value in the frontend or commit them to GitHub.
4. Select **Apply** and wait for both services to finish deploying.
5. Open `https://edunexus-app.onrender.com`. The API health check is at `https://edunexus-api.onrender.com/api/health`.

The Blueprint uses the service names `edunexus-api` and `edunexus-app`, which determine those URLs. If Render says either name is unavailable and you change it, also update the matching URL in `render.yaml` (`CLIENT_URL` for the website URL and `VITE_API_URL` for the API URL), then redeploy.

If you prefer a different host, or want to use a custom domain, the corresponding environment values must be updated too. Never send database passwords or secret values in chat.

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
