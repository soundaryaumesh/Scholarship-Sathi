# Scholarship Sathi

An MVP scholarship discovery and assistance platform built with the MERN stack and Gemini API.

## Features

- Browse and search a curated scholarship directory
- Filter by education level and state
- Rule-based eligibility checker (demonstration logic; not an official eligibility decision)
- AI chatbot grounded in scholarship records retrieved from MongoDB
- Optional MongoDB-backed chat history
- Seed script with clearly labelled sample scholarship records

## Requirements

- Node.js 18+
- MongoDB Atlas account or local MongoDB
- Gemini API key (Google AI Studio)

## Setup

### 1. Install dependencies

From the project root:

```bash
npm install
npm run install:all
```

### 2. Configure the backend

Copy `server/.env.example` to `server/.env` and fill in:

```env
PORT=5000
MONGODB_URI=mongodb+srv://...
GEMINI_API_KEY=...
CLIENT_ORIGIN=http://localhost:5173
```

Keep the Gemini key and MongoDB URI in the backend `.env` file only. Never put secrets in React/Vite environment variables.

### 3. Seed sample data

```bash
npm run seed
```

The included records are demonstration data, not verified live scholarship offers. Replace them with information checked against official scheme guidelines before presenting real-world recommendations.

### 4. Start the application

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend health: http://localhost:5000/api/health

## Gemini API

Create a Gemini API key through Google AI Studio and set `GEMINI_API_KEY` in `server/.env`. The backend uses the `@google/genai` SDK. If no key is configured, the chatbot endpoint returns a clear configuration error; the rest of the site still works.

## Important limitations

- Scholarship records are sample records for demonstrating the application.
- Eligibility matching is a basic rules-based pre-check. It does not guarantee eligibility or replace the official scheme authority's decision.
- Deadlines and requirements change. Verify each record from its official source and store a `lastVerified` date.
- The MVP does not include authentication, admin editing, file uploads, notifications, or production-grade rate limiting.
- Chat history is stored only when a `userId` is supplied. This starter does not implement user authentication; do not treat a client-supplied ID as secure identity.

## Suggested next improvements

1. Add admin authentication and CRUD for scholarship records.
2. Add proper student authentication and privacy controls.
3. Add server-side validation, rate limiting, logging, and tests.
4. Add document ingestion/RAG only if the curated MongoDB retrieval is no longer sufficient.
