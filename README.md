# Arunanshu Basu — Personal Portfolio

An experimental monochrome personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Three.js / React Three Fiber**.

## Design Direction
- **Creative Brutalism × Monochrome** (`#050505` / `#F5F5F0` / neutral greys)
- **Dark & Light Mode** toggle (persisted in `localStorage`)
- **Oversized Editorial Typography** (`Archivo Black`, `Space Grotesk`, `Inter`, `JetBrains Mono`)
- **Interactive 3D Metallic Sculpture** (procedural studio lighting via `@react-three/drei`, lazy-loaded with WebGL fallback)
- **Motion & Accessibility** (`prefers-reduced-motion` support, desktop custom cursor, scroll-triggered reveals, responsive mobile drawer)

## Project Structure
```
arunanshu-portfolio/
├── public/
│   └── Arunanshu_Basu_Resume.pdf   # Resume PDF download asset
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx        # Editorial bio, education & portrait placeholder
│   │   ├── AchievementsSection.tsx # Editable awards/certifications archive
│   │   ├── ContactSection.tsx      # Email copy, links, resume & dispatch form + footer
│   │   ├── CustomCursor.tsx        # Desktop contextual cursor
│   │   ├── ExperienceSection.tsx   # Scroll-linked vertical leadership timeline
│   │   ├── HeroScene.tsx           # Interactive 3D chrome sculpture
│   │   ├── HeroSection.tsx         # THINK. BUILD. CREATE. hero experience
│   │   ├── MagneticButton.tsx      # Subtle magnetic CTA interaction
│   │   ├── Navbar.tsx              # Sticky nav, live IST clock & theme toggle
│   │   ├── ProjectVisuals.tsx      # Interactive monochrome showcases
│   │   ├── SkillsSection.tsx       # Dual marquees & category accordion
│   │   └── WorkSection.tsx         # Selected Projects & case study modal
│   ├── data/
│   │   └── portfolio.ts            # Single source of truth for all content
│   ├── App.tsx
│   ├── index.css                   # Theme variables, grid, grain & marquee CSS
│   └── main.tsx
├── vercel.json                     # Vercel SPA + static asset caching config
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Vercel (Free Tier)

1. Push this `arunanshu-portfolio` folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import the repository.
3. Vercel automatically detects `vercel.json` / Vite:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Click **Deploy**. Every push to your default branch will trigger an automatic deployment.

Alternatively, using the Vercel CLI:
```bash
npx vercel
npx vercel --prod
```

## Editing Content
All portfolio copy, projects, roles, skills, achievements, and contact info live in `src/data/portfolio.ts`:
- Add project `githubUrl` / `demoUrl` fields to automatically enable GitHub and Demo buttons.
- Replace the `FIG. 01` portrait placeholder in `src/components/AboutSection.tsx` with your photo when ready.
- Update placeholder entries in `ACHIEVEMENTS` and unverified dates in `EXPERIENCES` as needed.
