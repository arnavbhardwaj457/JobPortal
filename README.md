# MERN Job Portal

A modern, production-quality SaaS-inspired Job Portal built with the MERN stack (MongoDB, Express, React, Node.js). 

## 🚀 Features

### Candidate Experience
- **Smart Job Search**: Advanced filtering by location, salary, experience, and employment type.
- **Profile Management**: Upload resumes (PDF), manage skills, education, and experience.
- **Dashboard**: Track application statuses (Pending, Accepted, Rejected) in real-time.
- **Save Jobs**: Bookmark jobs for later.

### Recruiter Experience
- **Company Profile**: Create and manage company branding, including logos and descriptions.
- **Job Posting**: Post jobs with dynamic requirements, skills, and salary ranges.
- **Applicant Tracking**: View applicants, download resumes, and update hiring statuses.
- **Analytics**: Visualize hiring data and pipeline metrics using dynamic Recharts.

### System Features
- **Authentication**: Secure JWT-based auth with Role-Based Access Control (RBAC).
- **Security**: Helmet, CORS, and Express Rate Limiter to prevent abuse.
- **File Uploads**: Direct streaming of files to Cloudinary for optimized delivery.
- **Responsive Design**: Mobile-first architecture with Framer Motion animations and Dark Mode support.

---

## 🛠️ Tech Stack

**Frontend:**
- React 19 + Vite
- React Router DOM v7
- Redux Toolkit (State Management)
- Tailwind-free CSS (Custom Design System with CSS variables)
- Framer Motion (Animations)
- React Hook Form + Zod (Validation)
- Recharts (Data Visualization)

**Backend:**
- Node.js + Express.js (ES Modules)
- MongoDB + Mongoose (Indexes & Aggregations)
- JWT (Authentication) & bcryptjs (Hashing)
- Cloudinary + Multer (Image & PDF storage)

---

## ⚙️ Installation & Setup

### 1. Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas cluster (or local instance)
- Cloudinary Account (Free tier is sufficient)

### 2. Clone the Repository
```bash
git clone <your-repo-url>
cd JobPortal
```

### 3. Backend Setup
```bash
cd server
npm install
```
Rename `server/.env.example` to `server/.env` and add your configurations:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Start the backend server:
```bash
npm run dev
```

### 4. Frontend Setup
Open a new terminal window:
```bash
cd client
npm install
```
Rename `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the development server:
```bash
npm run dev
```

---

## 🏗️ Project Architecture

```text
JobPortal/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable UI elements (Button, Input, Modal)
│   │   ├── hooks/          # Custom React hooks (useAuth, useDebounce)
│   │   ├── pages/          # Full page views (Home, Dashboard, Jobs)
│   │   ├── redux/          # RTK Slices (auth, jobs, applications)
│   │   ├── services/       # Axios API wrappers
│   │   ├── styles/         # Global CSS variables and component styles
│   │   └── utils/          # Validation schemas, constants, formatters
│   └── index.html
└── server/                 # Node/Express Backend
    ├── config/             # DB and Cloudinary configuration
    ├── controllers/        # Route handlers and business logic
    ├── middleware/         # Auth verification, rate limiting, error handling
    ├── models/             # Mongoose schemas with compound indexes
    ├── routes/             # Express API routes
    ├── services/           # External service wrappers
    ├── utils/              # Standardized API responses
    └── validators/         # Express-validator schemas
```

---

## 🚢 Deployment Guide

1. **Database**: Host your MongoDB database on **MongoDB Atlas**.
2. **Backend**: Deploy the `server` folder on **Render**, **Railway**, or **Heroku**. Make sure to set all Environment Variables in the hosting dashboard.
3. **Frontend**: Deploy the `client` folder on **Vercel** or **Netlify**. Ensure the build command is `npm run build` and output directory is `dist`. Set `VITE_API_URL` to your live backend URL.

---

## 📝 Future Improvements
- [ ] Implement optional Admin Dashboard for platform moderation.
- [ ] Add real-time chat between recruiters and candidates using Socket.io.
- [ ] Integrate email notifications (SendGrid/AWS SES) for application updates.
- [ ] Implement OAuth (Google/LinkedIn login).
