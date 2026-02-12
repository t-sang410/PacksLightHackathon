#!/bin/bash

# Start Backend
cd backend
if [ -z "$GEMINI_API_KEY" ]; then
  echo "Warning: GEMINI_API_KEY is not set. AI features will use fallback simulation."
fi
source venv/bin/activate
# Bind to 0.0.0.0 to allow access from other devices (e.g. your phone)
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# Start Mobile (Expo)
cd mobile
# Start Expo with tunnel or lan to ensure accessibility
npx expo start --lan &
MOBILE_PID=$!

echo "Shipyard Mobile MVP running..."
echo "Backend: http://0.0.0.0:8000"
echo "Scan the QR code above with Expo Go app"

trap "kill $BACKEND_PID $MOBILE_PID; exit" SIGINT SIGTERM

wait
