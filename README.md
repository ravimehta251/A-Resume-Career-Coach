# AI Resume & Career Coach

AI Resume & Career Coach is a production-oriented MERN stack application for resume analysis, mock interviews, skill-gap detection, roadmap generation, and career guidance.

## Overview

The project combines a TypeScript Express API, a React 18 + Vite frontend, and Mistral-powered AI workflows to help users upload resumes, track ATS insights, practice interviews, and manage their career profile. It also includes an admin dashboard for user and platform analytics.

## Features

- Resume upload and storage with PDF parsing, ATS scoring, and weakness detection.
- AI resume analysis, cover-letter generation, interview simulation, roadmap creation, and conversational career coaching.
- Secure authentication with JWT, password reset flow, protected routes, and role-based admin access.
- User profile management, resume history, interview history, roadmap history, and dashboard analytics.
- Admin tools for listing users, deleting users, and viewing platform metrics.
- Docker-based development and deployment support.

## Tech Stack

- Frontend: React 18, Vite, TypeScript, Tailwind CSS, React Router, TanStack Query, React Hook Form, Framer Motion, Chart.js, React Icons, React Hot Toast.
- Backend: Node.js, Express.js, TypeScript, MongoDB, Mongoose, JWT, bcryptjs, Multer, Cloudinary, Nodemailer, pdf-parse, Zod.
- AI: Mistral AI via `@mistralai/mistralai`.
- Tooling: npm workspaces, Docker, Docker Compose.

## Project Structure

```text
.
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── validation/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
├── docker-compose.yml
└── package.json
```

## Environment Variables

Create a `.env` file in the project root with the required values:

```dotenv
NODE_ENV=development
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
MISTRAL_API_KEY=your_mistral_api_key
MISTRAL_MODEL=codestral-2508
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
EMAIL_HOST=your_smtp_host
EMAIL_PORT=587
EMAIL_USER=your_email_user
EMAIL_PASS=your_email_password
```

## Installation

```bash
npm install
```

If you prefer installing per workspace:

```bash
npm install --workspace backend
npm install --workspace frontend
```

## Development

Run both apps from the repository root:

```bash
npm run dev
```

Or run them individually:

```bash
npm run dev --workspace backend
npm run dev --workspace frontend
```

## Build

```bash
npm run build
```

This builds the backend and frontend workspaces.

## Lint

```bash
npm run lint
```

## Deployment Notes

- The project is containerized with Docker and Docker Compose.
- The frontend is served through Vite in development and can be built for production deployment.
- The backend expects a MongoDB database, Mistral API credentials, Cloudinary credentials, and SMTP settings for email features.

## Main Modules

- Authentication: register, login, logout, forgot password, reset password.
- Resume: upload, list, and delete resumes.
- AI: analyze resume, chat with the career coach, generate interviews, create roadmaps, rewrite content, and generate cover letters.
- User: profile view and update.
- Admin: user management and analytics.

## Notes

- Resume uploads are designed for PDF files.
- Protected routes require a valid JWT session.
- AI responses and history are persisted so users can revisit prior interview and roadmap results.
