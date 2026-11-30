# WildLife Explorer – Global Species Discovery

> **Project Mission:** *“Exploring today. Conserving tomorrow.”*

**WildLife Explorer** is an easy-to-use web app where anyone can search for any animal (like *Tiger*, *Elephant*, *Axolotl*, or even with spelling mistakes like *aligator*) and instantly explore its scientific family tree, real-world photos, habitat & diet facts, and a live world map of real sightings.

- **Live Website:** [WildLife Explorer on Vercel](https://edzul-proj-ohnqplitg-gani16.vercel.app)
- **Demo Video:** [Watch Demo on Google Drive](https://drive.google.com/file/d/1Gbmzq2zzGiiDsGjsZ8EOyFDTKFc8TLLB/view?usp=sharing)

---

## What Problem Does It Solve?

Scientific wildlife databases usually require exact Latin names (like *Panthera tigris*), and animal information is scattered across different websites. **WildLife Explorer** brings everything together in one clean interface and uses AI so everyday users can search naturally.

---

## How It Works (4 Simple Steps)

1. **You search an animal** in the search bar (e.g., `"peacock"`, `"rat"`, or `"aye aye"`).
2. **Our backend checks live scientific databases** (**GBIF** first, then **iNaturalist**) to find the exact species.
3. **AI helps when needed:** If the search has a typo, slang, or an obscure name, **DeepSeek AI** identifies the right animal, filters out non-animals (like `"car"` or `"pizza"`), and summarizes its habitat, diet, and conservation status.
4. **Everything appears on screen:** Species card, photo gallery, country filter, interactive world map, and sighting records—with an **Offline Sample Mode** backup if the internet or an API is down.

---

## Key Features

- **Simple Animal Family Tree:** Shows classification in plain English (*Life Group*, *Body Type*, *Animal Type*, *Lifestyle Group*, *Animal Family*, *Close Group*) alongside scientific names.
- **Smart AI Search + 1-Hour Cache:** Understands spelling mistakes and rare animals while caching repeat searches to stay fast.
- **Interactive GIS Map (Leaflet):** Displays real GPS sighting pins on **Satellite** and **Terrain** map layers, with **Fullscreen**, **Recenter**, and **Zoom** controls.
- **Verified Photo Gallery:** Shows Creative Commons wildlife photos with photographer credits and a full-screen lightbox viewer.
- **Country & Record Filters:** Filter sightings by country (India, South Africa, USA, Kenya, etc.), photos, GPS coordinates, or observation type, plus **Load More** pagination.
- **Light & Dark Mode:** Adaptive UI with clear contrast across the navbar, cards, map, and wildlife meadow silhouette footer.
- **Offline Sample Mode:** One-click switch in the navbar to use built-in sample data when offline.

---

## Tech Stack

| Part | Technology | What It Does |
|---|---|---|
| **Frontend & Backend** | Next.js 16 (App Router), React 19, TypeScript 5 | Builds the UI pages and server API routes (`/api/species`, `/api/occurrences`) |
| **Styling** | Tailwind CSS v4 | Responsive layout, cards, Light/Dark themes |
| **Maps** | Leaflet + Esri Map Tiles | Interactive Satellite & Terrain world map with GPS pins |
| **AI Helper** | DeepSeek API (`deepseek-flash`) | Fixes typos, identifies rare animals, and extracts habitat/diet/status |
| **Wildlife Data** | GBIF, iNaturalist & Wikimedia APIs | Provides real scientific sightings, taxonomy, and licensed photos |

---

## Project Folder Structure

```text
wildlife/
├── public/images/              # App logo and local sample wildlife images
├── src/
│   ├── app/
│   │   ├── page.tsx            # Main page connecting search, map, gallery, and records
│   │   ├── layout.tsx          # Root HTML layout, fonts, and page metadata
│   │   ├── globals.css         # Global styles, Light/Dark surface themes, map popup CSS
│   │   └── api/
│   │       ├── species/route.ts       # Backend API: handles animal search
│   │       └── occurrences/route.ts   # Backend API: loads more sighting pages
│   ├── services/
│   │   ├── wildlifeService.ts         # Main search engine (GBIF -> iNaturalist -> AI -> Fallback)
│   │   └── llmWildlifeService.ts      # DeepSeek AI integration with 1-hour cache & 9s timeout
│   ├── components/
│   │   ├── Header.tsx          # Sticky navbar (Logo, Nav links, Live/Offline switch, Dark/Light mode)
│   │   ├── HeroSection.tsx     # Full-width search banner, popular chips, and feature cards
│   │   ├── SpeciesCard.tsx     # Animal overview, Animal Family Tree, and ecological facts
│   │   ├── ImageGallery.tsx    # Photo viewer, thumbnails, and full-screen lightbox
│   │   ├── CountryFilter.tsx   # Country dropdown filter
│   │   ├── ObservationMap.tsx  # Interactive Leaflet map (Satellite & Terrain)
│   │   ├── ObservationList.tsx # Sighting cards, filters, detail modal, and Load More
│   │   ├── StatusAlerts.tsx    # Loading skeleton, empty state, error & sample banners
│   │   ├── AboutModal.tsx      # Project overview popup
│   │   └── Footer.tsx          # Wildlife meadow silhouette footer with quick links
│   ├── data/
│   │   └── sampleWildlife.ts   # Built-in offline sample dataset
│   └── types/
│       └── wildlife.ts         # TypeScript data models
├── next.config.ts              # Next.js configuration
└── package.json                # Dependencies and scripts
```

---

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables (optional, for DeepSeek AI):**
   Create a `.env.local` file in the project root:
   ```env
   DEEPSEEK_API_KEY=your_api_key_here
   LLM_BASE_URL=https://api.deepseek.com
   LLM_MODEL=deepseek-flash
   ```
   *(Without a key, the app still works using GBIF, iNaturalist, and Offline Sample Mode.)*

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for production:**
   ```bash
   npm run build
   npm run start
   ```
