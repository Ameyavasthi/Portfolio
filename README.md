# Amey Avasthi - Technical Engineer Portfolio

> A high-end, production-ready developer portfolio built with React, TypeScript, and Vanilla CSS. Designed with a mature, engineer-focused brand identity emphasizing clean architecture, fluid typography, and pure CSS optimizations.

![Portfolio Preview](./public/vite.svg) (_Preview Image Placeholder_)

## 🚀 Live Demo

_(Insert Live Link Here once deployed to GitHub Pages/Vercel/Netlify)_

## 🛠️ Built With

- **Framework**: React 18 + Vite
- **Language**: TypeScript
- **Styling**: Pure Architecture-driven Vanilla CSS (`index.css`)
- **Icons**: Lucide React
- **Typography**: Space Grotesk (Primary) + Fira Code (Technical Monospace)
- **Deployment**: Production Ready

## 🌟 Key Features

- **Technical Aesthetic**: Utilizing a deep `#0b0f14` theme, cyan-blue technical accents, and a fixed scalable grid-blueprint overlay.
- **Fluid Typography**: Strict usage of CSS `clamp()` functions for heavily optimized desktop dominance collapsing gracefully into mobile layouts without JavaScript intervention.
- **Component Architecture**: Modular sections (`<About />`, `<Technical_Stack />`, `<Projects />`, `<Experience />`) built for easy expansion.
- **Zero Heavy Renderers**: No flashy templates, Three.js payloads, or unoptimized animations to ensure lightning-fast Time to Interactive (TTI).

## 📂 Project Structure

```text
portfolio/
├── public/                 # Static assets
├── src/
│   ├── components/         # Modular React functional components
│   │   ├── About.tsx
│   │   ├── Certifications.tsx
│   │   ├── Experience.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Projects.tsx
│   │   └── Skills.tsx      # Evaluates as <Technical_Stack />
│   ├── App.tsx             # Root assembly
│   ├── index.css           # Global theme, variables, and clamping logic
│   ├── main.tsx            # Entry point
│   └── vite-env.d.ts
├── index.html              # DOM Entry, Google Fonts CDN injection
├── package.json            # Scripts & Dependencies
├── tsconfig.json           # TS Configuration
└── vite.config.ts          # Vite Configuration
```

## ⚙️ Local Development

### Prerequisites

- Node.js (v16.0 or higher)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Ameyavasthi/portfolio.git
   ```

2. Navigate into the directory:

   ```bash
   cd portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   _The application will be available at `http://localhost:5173/`._

### Building for Production

Compile the TypeScript and build the static assets:

```bash
npm run build
```

The output will be generated inside the `/dist` directory, perfectly ready for deployment to platforms like Vercel, Netlify, or GitHub Pages.

## 🤝 Contact

- **Email**: [ameyavasthi@gmail.com](mailto:ameyavasthi@gmail.com)
- **LinkedIn**: [Amey Avasthi](https://www.linkedin.com/in/amey-avasthi-700745257/)
- **GitHub**: [Ameyavasthi](https://github.com/Ameyavasthi)

---

_Architected and developed by Amey Avasthi © 2026_
