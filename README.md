# Shipyard Creator Contest MVP

High-fidelity MVP mobile web app for the "Shipyard Creator Contest", targeting the Gabby Beckford (@packslight) community.

## Tech Stack
- Frontend: Next.js 14, Tailwind CSS, Framer Motion, Anime.js
- Backend: FastAPI, Google Gemini 2.0 Flash

## Design
"Vintage 1950s Travel Poster" aesthetic with deep cobalt blues, terracotta accents, and parchment textures.

## Setup

1. **Backend:**
   ```bash
   cd backend
   pip install -r requirements.txt
   export GEMINI_API_KEY="your_key_here"
   uvicorn main:app --reload
   ```

2. **Frontend:**
   ```bash
   ```

3. **Mobile (Expo):**
   ```bash
   cd mobile
   npx expo start
   ```

## Key Features
- **The Hub:** AI-powered travel plan generation.
- **Daily:** Micro-actions with confetti rewards.
- **Wins:** Gamified stats and badges.
- **Packs:** Premium challenge marketplace.
- **Profile:** Settings and user summary.

## Running the App
- For **Mobile**: Run `./run_mobile.sh` and scan the QR code with Expo Go.
- For **Web**: Run `./run.sh`.
