# AI Skincare Assistant

A full-stack web app that gives personalized skin analysis and routines from a short questionnaire and a selfie. Uses rule-based logic plus optional Google Vision API for face detection.

## Features

- **Landing** – Start skin analysis, Login/Signup
- **Questionnaire** – Select skin concerns (Acne, Oily, Dry, Dark Circles, Pigmentation, Sensitive)
- **Image upload** – Upload or capture a selfie
- **Results** – Skin type, concerns, morning/night routines, recommended ingredients
- **User auth** – Login/signup with JWT; reports saved when logged in
- **Dashboard** – Skin progress tracking, past reports, star ratings
- **Admin panel** – Manage skincare rules (ingredient maps per concern)

Backend uses rule-based logic (no CNN). Optional Google Vision API for face detection.

## Tech Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB (optional)
- **AI:** Rule-based engine + optional Google Cloud Vision API

## Setup

### 1. Backend

```bash
cd server
npm install
cp .env.example .env
# Edit .env: set MONGODB_URI if you use MongoDB
npm run dev
```

Server runs at `http://localhost:3001`. Works without MongoDB (results are not persisted then).

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173` and proxies `/api` to the backend.

### 3. MongoDB (required for auth & saved reports)

Install MongoDB and set `MONGODB_URI` in `server/.env`. User accounts, saved reports, and admin rules require MongoDB.

### 4. Admin user (optional)

```bash
cd server
# Set ADMIN_EMAIL and ADMIN_PASSWORD in .env
npm run seed:admin
```

### 5. Google Sign-In (optional)

1. Go to [Google Cloud Console](https://console.cloud.google.com/apis/credentials)
2. Create a project (or use existing) and enable the Google+ API / Google Identity
3. Create **OAuth 2.0 Client ID** (Web application)
4. Add authorized JavaScript origins: `http://localhost:5173` (and your production URL)
5. Set env vars:
   - **Server** `server/.env`: `GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com`
   - **Client** `client/.env`: `VITE_GOOGLE_CLIENT_ID=your-client-id.apps.googleusercontent.com`

Without these, the Google Sign-In button will not appear; email/password login still works.

### 6. Optional: Google Vision API

1. Create a Google Cloud project and enable the Vision API.
2. Create a service account and download its JSON key.
3. Set `GOOGLE_APPLICATION_CREDENTIALS` to the path of that JSON file.

Without it, the backend uses simulated face attributes and the same rule-based analysis.

## Project Structure

```
AI_Skincare_Assistent/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/          # Landing, Questionnaire, ImageUpload, Results
│   │   ├── api/            # analyzeSkin API client
│   │   └── App.jsx
│   └── ...
├── server/                 # Express backend
│   ├── routes/             # POST /analyze-skin
│   ├── services/           # vision, skinAnalysis, recommendations
│   ├── models/             # SkinAnalysis (MongoDB)
│   └── index.js
└── README.md
```

## API

- **POST /auth/signup** – Body: `{ email, password, name? }` → `{ token, user }`
- **POST /auth/login** – Body: `{ email, password }` → `{ token, user }`
- **GET /auth/me** – `Authorization: Bearer <token>` → `{ user }`
- **POST /analyze-skin** – Body: `{ image: "<base64>", questionnaire: { skinConcerns: [] } }` + optional `Authorization`  
  Returns: `{ skinType, skinConcerns, morningRoutine, nightRoutine, recommendedIngredients, id? }`
- **GET /reports** – `Authorization` required → `{ reports }`
- **GET /reports/:id** – `Authorization` required
- **PATCH /reports/:id/rating** – Body: `{ rating: 1-5 }` – `Authorization` required
- **GET/PUT/DELETE /admin/rules** – Admin only – manage ingredient rules

## Theme

Dermatology-style UI: white, cream, pastel blue, soft pink, mint, lavender. Mobile-first and responsive.
