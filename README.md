# WildLife Explorer

> *"Exploring today. Conserving tomorrow."*

WildLife Explorer is a web app I built to help people easily search for any animal and learn about it in one place. Instead of looking up confusing scientific websites, you can just type a normal animal name—even with a small spelling mistake—and see its photos, facts, family tree, and a world map of where it has been spotted.

- **Live Website:** https://edzul-proj-ohnqplitg-gani16.vercel.app
- **Demo Video:** [Watch on Google Drive](https://drive.google.com/file/d/1Gbmzq2zzGiiDsGjsZ8EOyFDTKFc8TLLB/view?usp=sharing)

---

## Why I Built This

Most wildlife databases only work well if you already know the exact Latin name of an animal (like *Panthera tigris*). I wanted to make something simple for students and nature lovers where you can just type "tiger", "peacock", or "axolotl" and immediately get real sightings, photos, and clear information.

---

## What You Can Do On This Site

- **Search any animal:** Type a common name, scientific name, or even a misspelled name. If the main databases are unsure, DeepSeek AI helps figure out which animal you meant.
- **See the Animal Family Tree:** Shows the animal's classification using simple words (Life Group, Body Type, Animal Type, etc.) instead of only hard scientific terms.
- **View real photos:** Pulls Creative Commons wildlife photos with proper photographer credits and a full-screen viewer.
- **Explore the world map:** Interactive Leaflet map with Satellite and Terrain views showing real GPS pins of sightings.
- **Filter by country:** Narrow down sightings to a specific country like India, South Africa, the US, or Kenya.
- **Works offline too:** Has a built-in Sample Mode toggle in the top bar in case the internet or an external API is down during a demo.
- **Light & Dark Mode:** Switch between light and dark themes anytime.

---

## Tech Stack

- **Frontend & Backend:** Next.js 16, React, TypeScript, Tailwind CSS
- **Maps:** Leaflet (with Esri Satellite & Terrain tiles)
- **Data & Photos:** GBIF API, iNaturalist API, Wikimedia Commons
- **AI Helper:** DeepSeek API (for fixing typos and rare animal names)

---

## Main Folders

- `src/app/` — The main page (`page.tsx`), layout, styles, and backend API routes (`/api/species`, `/api/occurrences`).
- `src/services/` — Handles fetching animal data from GBIF, iNaturalist, and DeepSeek AI.
- `src/components/` — All UI parts like the navbar, search bar, species card, photo gallery, map, observation list, and footer.
- `src/data/` — Built-in sample animal data used for Offline Mode.
- `src/types/` — TypeScript types for species, photos, and sightings.

---

## How to Run It

1. Install packages:
   ```bash
   npm install
   ```

2. (Optional) Add your DeepSeek API key in `.env.local`:
   ```env
   DEEPSEEK_API_KEY=your_api_key_here
   LLM_BASE_URL=https://api.deepseek.com
   LLM_MODEL=deepseek-flash
   ```

3. Start the app:
   ```bash
   npm run dev
   ```
   Then open `http://localhost:3000` in your browser.
