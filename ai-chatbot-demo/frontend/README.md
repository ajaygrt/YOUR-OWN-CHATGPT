# Frontend — AI Chatbot for MCA Students (Teaching Version)

Stack: **React + Vite + Tailwind** with dark/light theme, chat bubbles, and chat memory.

## Run

```bash
npm install
npm run dev
# http://localhost:5173
```

In dev, the Vite dev server proxies `/api` to your backend at `http://localhost:3001` (see `vite.config.js`).

## Build

```bash
npm run build
npm run preview
```

## Notes
- Messages array keeps chat history (system/user/assistant).
- Backend endpoint used: `POST /api/chat` with `{ messages }`.
- For production, replace `fetch('/api/chat')` with your backend URL or use an env var like `VITE_API_BASE`.
