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

**A production-ready, serverless phone verification system built as a full-stack assignment.**  
JWT authentication · Twilio OTP delivery · AWS Lambda backend · Next.js + shadcn/ui frontend

[Live Demo](https://serverless-phone-verification.vercel.app) · [API Docs](#-api-reference) · [Report Bug](https://github.com/abhiishekh/phone-verification-system/issues)

</div>

---

## 📋 Table of Contents

- [Assignment Requirements](#-assignment-requirements)
- [Overview](#overview)
- [Features](#-features)
- [System Architecture](#️-system-architecture)
- [Application Flow](#-application-flow)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#️-deployment)
- [API Reference](#-api-reference)
- [Screenshots](#-screenshots)

---

## 📌 Assignment Requirements

> This project was built as a full-stack assignment with the following specifications:

| # | Requirement | Status |
|---|---|---|
| 1 | Node.js + Express.js API server with MongoDB for persistent storage | ✅ Done |
| 2 | Phone number verification via Twilio Verify SDK (SMS OTP) | ✅ Done |
| 3 | Send OTP → Verify OTP → Update user phone status. **OTP expires in 2 minutes** | ✅ Done |
| 4 | JWT-based API authorization | ✅ Done |
| 5 | Modular, production-style code with comments | ✅ Done |
| 6 | Deploy backend via AWS API Gateway + Lambda | ✅ Done |
| 7 | Minimal frontend showcasing the full verification flow | ✅ Done |

---

## Overview

This is a full-stack, production-grade phone verification system demonstrating real-world patterns used in modern SaaS applications — from user registration and JWT-based session management to phone OTP verification via Twilio, all deployed on serverless infrastructure.

The backend is built with **Express.js** wrapped in a Lambda handler via the Serverless Framework — infinitely scalable and cost-efficient. The frontend is a **Next.js App Router** application with **shadcn/ui** components, **React Hook Form** for validated form handling, and protected route middleware — deployed on Vercel.

Key implementation detail: **OTP codes expire after exactly 2 minutes**, enforced server-side. After expiry, the user must request a new code. A live countdown timer is shown in the UI so users always know how long they have left.

---

## ✨ Features

| Category | Feature |
|---|---|
| 🔐 **Auth** | JWT-based authentication with secure token handling |
| 📲 **OTP** | Phone number verification via Twilio Verify API |
| ⏱️ **2-Min Expiry** | OTP expires in 120 seconds — enforced server-side + live countdown in UI |
| 🔁 **Resend** | Resend OTP button activates after expiry with timer reset |
| 🛡️ **Security** | Helmet, CORS, Rate Limiting, bcrypt password hashing |
| 🌍 **Global** | Country code selector with international phone support |
| ⚡ **Infra** | Serverless backend — AWS Lambda + API Gateway |
| ☁️ **DB** | MongoDB Atlas with Mongoose ODM |
| 📋 **Forms** | React Hook Form with full client-side validation |
| 🎨 **UI** | shadcn/ui component library built on Tailwind CSS |
| 📱 **Frontend** | Responsive Next.js UI with protected dashboard routes |
| 🧠 **Architecture** | Middleware-based, layered folder structure |
| 🚨 **Reliability** | Global error handling with typed responses |
| 🎯 **TypeScript** | End-to-end TypeScript on both frontend and backend |

---

## 🏗️ System Architecture

```
┌──────────────────────────────┐
│      Next.js Frontend        │
│     (Vercel Deployment)      │
│  shadcn/ui · React Hook Form │
└─────────────┬────────────────┘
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
┌──────────┐  ┌──────────────────────────┐
│ MongoDB  │  │     Twilio Verify API    │
│  Atlas   │  │  OTP delivery via SMS    │
│(User DB) │  │  ⏱️ 2-minute expiry TTL  │
└──────────┘  └──────────────────────────┘
```

---

## 🔄 Application Flow

### Auth Flow (Register / Login)

```
User fills Register/Login form (React Hook Form + Zod validation)
           ↓
Frontend sends POST /auth/register or /auth/login
           ↓
Backend validates request body (Zod schema)
           ↓
Password hashed with bcrypt (register) / compared (login)
           ↓
JWT token generated and signed
           ↓
Token returned → stored securely on client
           ↓
Protected routes become accessible
```

### OTP Verification Flow

```
User enters phone number on dashboard
           ↓
Frontend sends POST /verification/send-otp
           ↓
Backend calls Twilio Verify API → OTP SMS sent to phone
           ↓
⏱️ 2-minute countdown timer starts in the UI
           ↓
User receives OTP · enters it in the form
           ↓
Frontend sends POST /verification/verify-otp
           ↓
Backend verifies with Twilio + checks TTL (max 120 seconds)
           ↓
✅ Valid → phone_verified: true saved in MongoDB · UI updates
❌ Expired (> 2 min) → 400 error returned
           ↓
User clicks "Resend OTP" → new code issued · timer resets
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| Next.js (App Router) | React framework with SSR & edge middleware |
| TypeScript | End-to-end type safety |
| shadcn/ui | Accessible, composable UI component library |
| React Hook Form | Performant form state management with validation |
| Tailwind CSS | Utility-first styling |
| Next.js Middleware | JWT-based route protection at the edge |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express.js | REST API server |
| TypeScript | Strongly typed backend logic |
| AWS Lambda | Serverless function execution |
| AWS API Gateway | HTTP endpoint exposure |
| Serverless Framework | Lambda deployment & configuration |
| MongoDB Atlas + Mongoose | Cloud database & ODM |
| Twilio Verify API | OTP SMS delivery, verification & 2-min TTL management |
| JSON Web Tokens (JWT) | Stateless authentication |
| bcrypt | Secure password hashing |
| Helmet | HTTP security headers |
| express-rate-limit | API abuse protection |
| Zod | Request body schema validation |

---

## 📁 Project Structure

```
phone-verification-system/
│
├── backend/
│   ├── src/
│   │   ├── config/          # DB connection, env config
│   │   ├── controllers/     # Route handler logic
│   │   ├── middlewares/     # JWT auth, error handler, rate limiter
│   │   ├── models/          # Mongoose schemas (User)
│   │   ├── routes/          # Express route definitions
│   │   ├── services/        # Twilio, JWT, bcrypt service abstractions
│   │   ├── utils/           # Helper functions & typed response utils
│   │   ├── validations/     # Zod request schemas
│   │   ├── app.ts           # Express app setup (middleware, routes)
│   │   ├── server.ts        # Local dev server entry point
│   │   └── lambda.ts        # AWS Lambda handler via serverless-http
│   │
│   ├── dist/                # Compiled JS output
│   ├── serverless.yml       # Serverless Framework deployment config
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── app/
│   │   ├── (auth)/          # Register & Login pages
│   │   ├── dashboard/       # Protected dashboard + OTP verification flow
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/              # shadcn/ui primitives
│   │   └── OtpTimer.tsx     # 2-minute live countdown component
│   ├── lib/                 # Utility functions, API client
│   ├── services/            # Typed API call abstractions
│   ├── middleware.ts         # Next.js JWT route protection
│   ├── package.json
│   └── next.config.ts
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+
- **MongoDB Atlas** account → [Create free cluster](https://www.mongodb.com/cloud/atlas)
- **Twilio** account with Verify Service enabled → [Twilio Console](https://console.twilio.com)
- **AWS CLI** configured with IAM credentials
- **Serverless Framework**: `npm install -g serverless`

---

### Environment Variables

Create `backend/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_jwt_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_VERIFY_SERVICE_SID=your_twilio_verify_service_sid
OTP_EXPIRY_SECONDS=120
CLIENT_URL=http://localhost:3000
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

> ⚠️ **Never commit `.env` files to version control.** Already excluded via `.gitignore`.

---

### Backend Setup (Local)

```bash
cd backend
npm install
npm run dev        # ts-node-dev with hot reload
```

Runs at `http://localhost:5000`

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:3000`

---

## ☁️ Deployment

### Backend → AWS Lambda (Serverless Framework)

```bash
aws configure
# Enter Access Key, Secret Key, region (e.g. ap-south-1)

cd backend
serverless deploy
```

Serverless outputs your **API Gateway endpoint URL**. Copy it and update your frontend:

```env
NEXT_PUBLIC_API_URL=https://xxxxxxxxxx.execute-api.ap-south-1.amazonaws.com/prod/api
```

To tear down the deployment:
```bash
serverless remove
```

---

### Frontend → Vercel

**Vercel Dashboard:**
1. Push repo to GitHub
2. [vercel.com](https://vercel.com) → New Project → Import repo
3. Set Root Directory to `frontend`
4. Add environment variable: `NEXT_PUBLIC_API_URL`
5. Deploy ✅

---

## 📡 API Reference

### Auth Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/v1/auth/register` | Register a new user | ❌ |
| `POST` | `/api/v1/auth/login` | Login and receive JWT | ❌ |
| `GET` | `/api/v1/user/profile` | Get current user profile | ✅ JWT |

### OTP Endpoints

| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/v1/verification/send-otp` | Send OTP to phone number (valid for **2 minutes**) | ✅ JWT |
| `POST` | `/api/v1/verification/verify-otp` | Verify OTP — returns `400` if expired or invalid | ✅ JWT |

---

**Register:**
```json
POST /api/v1/auth/register
{
  "name": "Abhishek Maurya",
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Send OTP:**
```json
POST /api/v1/verification/send-otp
{
  "phoneNumber": "+919876543210"
}

// Response
{
  "message": "OTP sent successfully. Code expires in 2 minutes."
}
```

**Verify OTP:**
```json
POST /api/v1/verification/verify-otp
{
  "phoneNumber": "+919876543210",
  "code": "123456"
}

// Success
{ "message": "Phone verified successfully", "phone_verified": true }

// Expired (> 2 minutes)
{ "error": "OTP has expired. Please request a new code." }
```

---

## 📸 Screenshots

| Register | OTP Verification | Dashboard |
|---|---|---|
| ![Register](./screenshots/register.png) | ![OTP](./screenshots/otp.png) | ![Dashboard](./screenshots/dashboard.png) |

---

<div align="center">

Built by **[Abhishek Maurya](https://hellocoders.in)**  
Full-Stack & GenAI Engineer · 4 years of experience shipping production SaaS systems

[![Portfolio](https://img.shields.io/badge/Portfolio-hellocoders.in-blue?style=flat-square)](https://hellocoders.in)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=flat-square&logo=linkedin)](https://linkedin.com/in/abhiishek08)
[![Twitter](https://img.shields.io/badge/Twitter-Follow-1DA1F2?style=flat-square&logo=twitter)](https://twitter.com/_mauryaaa)

</div>
