# EcoSphere AI

**Trace. Reduce. Restore.**

A next-generation AI-powered Carbon Footprint Awareness Platform built for hackathons and production deployment.

## Features

- **Eco Hub** — Hero with 3D Earth, live global impact dashboard, environment data
- **Carbon Calculator** — Multi-step wizard with AI insights and PDF roadmap export
- **AI Eco Assistant** — Chat-based sustainability coach
- **Green Arcade** — Eco Sort, Carbon Balance, and Climate Quiz mini-games
- **Climate Action Center** — Educational resources with PDF downloads
- **Analytics Dashboard** — Interactive charts (Pie, Area, Radar, Line)
- **Community Hub** — Leaderboards, daily challenges, badges, XP system
- **AI Waste Recognition** — Image upload with TensorFlow.js classification
- **Climate Simulator** — Interactive policy impact simulation
- **Admin Analytics** — Platform metrics for organizers

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite 8, TypeScript |
| Styling | Tailwind CSS 4, Framer Motion |
| 3D | Three.js, React Three Fiber |
| Charts | Recharts, Chart.js |
| AI/ML | TensorFlow.js |
| Backend | Firebase (Auth, Firestore, Storage) |
| PWA | vite-plugin-pwa, Workbox |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_WEATHER_API_KEY=your_openweathermap_api_key
```

The app uses OpenWeatherMap when `VITE_WEATHER_API_KEY` is provided. If the key is missing, it falls back to Open-Meteo for weather data without requiring an API key.

The app still works without Firebase configuration using local storage for gamification state.

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy the dist/ folder to Netlify
```

### Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## Project Structure

```
src/
├── components/
│   ├── 3d/          # Three.js Earth scene
│   ├── layout/        # Header, Footer, Layout
│   └── ui/            # Reusable UI components
├── context/           # App state (dark mode, XP, badges)
├── firebase/          # Firebase configuration
├── hooks/             # Custom React hooks
├── pages/             # 10 application pages
├── services/          # API services (environment data)
├── types/             # TypeScript interfaces
└── utils/             # Carbon calculator, simulation, helpers
```

## Accessibility

- Keyboard navigation throughout
- ARIA labels and roles
- Skip-to-content link
- High contrast mode toggle
- Reduced motion support (prefers-reduced-motion)
- Voice guidance via Web Speech API
- WCAG-compliant color contrast

## PWA

The app is installable as a Progressive Web App with offline support via service workers.

## License

MIT
