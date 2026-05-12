# 📱 Serverless Phone Verification System

<div align="center">

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![AWS Lambda](https://img.shields.io/badge/AWS_Lambda-FF9900?style=for-the-badge&logo=awslambda&logoColor=white)
![API Gateway](https://img.shields.io/badge/AWS_API_Gateway-FF4F8B?style=for-the-badge&logo=amazonaws&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Twilio](https://img.shields.io/badge/Twilio-F22F46?style=for-the-badge&logo=twilio&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**A production-ready, serverless phone verification system with JWT authentication, OTP delivery via Twilio, and a scalable AWS Lambda backend.**

[Live Demo](https://your-demo-link.vercel.app) · [API Docs](#api-reference) · [Report Bug](https://github.com/yourusername/phone-verification-system/issues) · [Request Feature](https://github.com/yourusername/phone-verification-system/issues)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#-features)
- [System Architecture](#️-system-architecture)
- [Application Flow](#-application-flow)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup-local)
  - [Frontend Setup](#frontend-setup)
  - [Environment Variables](#environment-variables)
- [Deployment](#-deployment)
  - [Backend → AWS Lambda](#backend--aws-lambda-via-serverless-framework)
  - [Frontend → Vercel](#frontend--vercel)
- [API Reference](#-api-reference)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## Overview

This project is a full-stack, production-grade phone verification system built to demonstrate real-world patterns used in modern SaaS applications. It covers the complete auth lifecycle — from user registration and JWT-based session management to phone OTP verification via Twilio — all deployed on a serverless infrastructure using AWS Lambda and API Gateway.

The backend is built with Express.js wrapped in a Lambda handler using the Serverless Framework, making it infinitely scalable and cost-efficient. The frontend is a Next.js App Router application deployed on Vercel with protected route middleware.

---

## ✨ Features

| Category | Feature |
|---|---|
| 🔐 **Auth** | JWT-based authentication with secure token handling |
| 📲 **OTP** | Phone number verification via Twilio Verify API |
| ⏳ **UX** | OTP expiration timer + resend functionality |
| 🛡 **Security** | Helmet, CORS, Rate Limiting, bcrypt password hashing |
| 🌍 **Global** | Country code selector with international phone support |
| ⚡ **Infra** | Serverless backend — AWS Lambda + API Gateway |
| ☁️ **DB** | MongoDB Atlas with Mongoose ODM |
| 📱 **Frontend** | Responsive UI with protected dashboard routes |
| 🧠 **Architecture** | Middleware-based, layered folder structure |
| 🚨 **Reliability** | Global error handling with typed responses |
| 🎯 **TypeScript** | End-to-end TypeScript on both frontend and backend |

---

## 🏗️ System Architecture

```
┌─────────────────────────┐
│     Next.js Frontend    │
│   (Vercel Deployment)   │
└────────────┬────────────┘
             │ HTTPS Requests
             ▼
┌─────────────────────────┐
│    AWS API Gateway      │
│  (REST API Endpoint)    │
└────────────┬────────────┘
             │ Invokes
             ▼
┌─────────────────────────┐
│      AWS Lambda         │
│  Express.js + Node.js   │
│  (Serverless Handler)   │
└──────┬──────────┬───────┘
       │          │
       ▼          ▼
┌──────────┐  ┌──────────────────┐
│ MongoDB  │  │  Twilio Verify   │
│  Atlas   │  │      API         │
│(User DB) │  │  (OTP Delivery)  │
└──────────┘  └──────────────────┘
```

---

## 🔄 Application Flow

### Auth Flow (Register / Login)

```
User Submits Register/Login Form
           ↓
Frontend sends POST /auth/register or /auth/login
           ↓
Backend validates request body (Zod/Joi)
           ↓
Password hashed using bcrypt (register) / compared (login)
           ↓
JWT token generated and signed
           ↓
Token returned to frontend → stored in httpOnly cookie / localStorage
           ↓
Protected routes become accessible
```

### OTP Verification Flow

```
User enters phone number on dashboard
           ↓
Frontend sends POST /verify/send-otp
           ↓
Backend calls Twilio Verify API → OTP SMS delivered
           ↓
User receives OTP on their phone
           ↓
User enters OTP → Frontend sends POST /verify/check-otp
           ↓
Backend verifies OTP with Twilio
           ↓
Phone number marked as verified in MongoDB
           ↓
UI updates to show verified status ✅
```

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | React framework with SSR/SSG |
| TypeScript | Type safety across the app |
| Tailwind CSS | Utility-first styling |
| Next.js Middleware | Route protection on the edge |
| Axios / Fetch | API communication |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express.js | REST API server |
| TypeScript | Strongly-typed backend logic |
| AWS Lambda | Serverless function execution |
| AWS API Gateway | HTTP endpoint exposure |
| Serverless Framework | Lambda deployment & config |
| MongoDB Atlas + Mongoose | Cloud database & ODM |
| Twilio Verify API | OTP SMS delivery & verification |
| JSON Web Tokens (JWT) | Stateless authentication |
| bcrypt | Secure password hashing |
| Helmet | HTTP security headers |
| express-rate-limit | API abuse protection |
| Zod / Joi | Request body validation |

---

## 📁 Project Structure

```
phone-verification-system/
│
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection, env config
│   │   ├── controllers/     # Route handler logic
│   │   ├── middlewares/     # Auth, error, rate-limit middlewares
│   │   ├── models/          # Mongoose schemas (User, etc.)
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Twilio, JWT, bcrypt service logic
│   │   ├── utils/           # Helper functions
│   │   ├── validations/     # Request body schemas
│   │   ├── app.ts           # Express app setup
│   │   ├── server.ts        # Local dev server entry
│   │   └── lambda.ts        # AWS Lambda handler (serverless-http)
│   │
│   ├── dist/                # Compiled JS output
│   ├── serverless.yml       # Serverless Framework config
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/                 # Next.js App Router pages
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utility functions, API client
│   ├── services/            # API call abstractions
│   ├── middleware.ts         # Next.js route protection
│   ├── package.json
│   └── next.config.ts
│
├── screenshots/             # App screenshots for README
├── architecture.png         # System architecture diagram
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed and configured:

- **Node.js** v18+
- **npm** or **yarn**
- **MongoDB Atlas** account → [Create free cluster](https://www.mongodb.com/cloud/atlas)
- **Twilio** account with Verify Service enabled → [Twilio Console](https://console.twilio.com)
- **AWS CLI** configured with IAM credentials (for Lambda deployment)
- **Serverless Framework** CLI: `npm install -g serverless`

---

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_VERIFY_SERVICE_SID=your_twilio_verify_service_sid
CLIENT_URL=http://localhost:3000
```

Create a `.env.local` file in the `frontend/` directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

> ⚠️ **Never commit `.env` files to version control.** They are already excluded via `.gitignore`.

---

### Backend Setup (Local)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Compile TypeScript
npm run build

# Start local dev server
npm run dev
```

The backend runs at `http://localhost:5000`

---

### Frontend Setup

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start Next.js dev server
npm run dev
```

The frontend runs at `http://localhost:3000`

---

## ☁️ Deployment

### Backend → AWS Lambda (via Serverless Framework)

Ensure AWS CLI is configured:
```bash
aws configure
# Enter your AWS Access Key, Secret Key, region (e.g. ap-south-1)
```

Deploy to AWS:
```bash
cd backend

# Install Serverless Framework globally (if not already)
npm install -g serverless

# Deploy
serverless deploy
```

After deployment, Serverless will output your **API Gateway endpoint URL**. Copy it and update your frontend environment variable:

```env
NEXT_PUBLIC_API_URL=https://xxxxxxxxxx.execute-api.ap-south-1.amazonaws.com/prod/api
```

To remove the deployment:
```bash
serverless remove
```

---

### Frontend → Vercel

**Option 1 — Vercel CLI:**
```bash
npm install -g vercel
cd frontend
vercel
```

**Option 2 — Vercel Dashboard (Recommended):**

1. Push your repository to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Set **Root Directory** to `frontend`
5. Add your environment variables under **Settings → Environment Variables**:
   ```
   NEXT_PUBLIC_API_URL = https://your-lambda-url/api
   ```
6. Click **Deploy** ✅

---

## 📡 API Reference

### Auth Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register a new user | ❌ |
| `POST` | `/api/auth/login` | Login and receive JWT | ❌ |
| `GET` | `/api/auth/me` | Get current user profile | ✅ JWT |

### OTP Endpoints

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| `POST` | `/api/verify/send-otp` | Send OTP to phone number | ✅ JWT |
| `POST` | `/api/verify/check-otp` | Verify OTP entered by user | ✅ JWT |

**Example — Register:**
```json
POST /api/auth/register
{
  "name": "Abhishek Maurya",
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Example — Send OTP:**
```json
POST /api/verify/send-otp
{
  "phoneNumber": "+919876543210"
}
```

**Example — Verify OTP:**
```json
POST /api/verify/check-otp
{
  "phoneNumber": "+919876543210",
  "code": "123456"
}
```

---

## 📸 Screenshots

> Add your screenshots inside the `screenshots/` folder and reference them here.

| Register Page | OTP Verification | Dashboard |
|---|---|---|
| ![Register](./screenshots/register.png) | ![OTP](./screenshots/otp.png) | ![Dashboard](./screenshots/dashboard.png) |

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve this project:

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">

Built with ❤️ by **[Abhishek Maurya](https://hellocoders.in)**

[![Portfolio](https://img.shields.io/badge/Portfolio-hellocoders.in-blue?style=flat-square)](https://hellocoders.in)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/yourprofile)
[![Twitter](https://img.shields.io/badge/Twitter-Follow-1DA1F2?style=flat-square&logo=twitter)](https://twitter.com/yourhandle)

</div>