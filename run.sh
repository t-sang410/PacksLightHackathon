#!/bin/bash

# Start Backend
cd backend
if [ -z "$GEMINI_API_KEY" ]; then
  echo "Warning: GEMINI_API_KEY is not set. AI features will use fallback simulation."
fi
# Bind to 0.0.0.0 to allow access from other devices (e.g. your phone)
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Start Frontend
cd ../frontend
# Bind Next.js to 0.0.0.0
npm run dev -- -H 0.0.0.0 &
FRONTEND_PID=$!

echo "Shipyard MVP running..."
echo "Backend: http://0.0.0.0:8000"
echo "Frontend: http://0.0.0.0:3000"

trap "kill $BACKEND_PID $FRONTEND_PID; exit" SIGINT SIGTERM

wait
