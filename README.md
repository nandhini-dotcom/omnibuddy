# OmniBuddy AI

One central AI assistant accessible from a website, WhatsApp, Instagram DMs and Telegram.

## Status
Phase 1 – project setup (React + Vite client, Express server).

## Requirements
- Node.js 22 LTS (or 20.19+)
- npm

## Setup
```powershell
npm run install:all
```

Create `server\.env` from `server\.env.example` and `client\.env` from `client\.env.example`.

## Run both servers
```powershell
npm run dev
```

- Client: http://localhost:5173
- Server health check: http://localhost:5000/api/health