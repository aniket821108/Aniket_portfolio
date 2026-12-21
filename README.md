<div align="center">
  <a href="https://aniket-portfolio-sable-rho.vercel.app/">
    <img src="client/public/favicon.svg" alt="Aniket Kumar AK Monogram Logo" width="76" height="76" />
  </a>

  <h1>Aniket Kumar — Developer Portfolio</h1>

  <p>
    <strong>Full-Stack Engineer &amp; Machine Learning Practitioner</strong><br />
    Interactive dark-themed MERN + Three.js portfolio featuring 3D WebGL visuals, glassmorphic UI, live GitHub telemetry, interactive project showcases, and a MongoDB-backed REST API.
  </p>

  <p>
    <a href="https://aniket-portfolio-sable-rho.vercel.app/">
      <img src="https://img.shields.io/badge/Live_Portfolio-Vercel-7c5af0?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Portfolio" />
    </a>
    <a href="https://aniket-portfolio-1-2585.onrender.com/api/health">
      <img src="https://img.shields.io/badge/Backend_API-Render-22d3ee?style=for-the-badge&logo=render&logoColor=050810" alt="Backend API" />
    </a>
    <img src="https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react&logoColor=050810" alt="React 18" />
    <img src="https://img.shields.io/badge/Three.js-0.185-f1f5f9?style=for-the-badge&logo=threedotjs&logoColor=050810" alt="Three.js" />
    <img src="https://img.shields.io/badge/Node.js_%2B_Express-4.19-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js & Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose_8-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  </p>

  <p>
    <a href="#-live-portfolio-preview">Preview</a> •
    <a href="#-featured-projects-showcase">Projects Showcase</a> •
    <a href="#-tech-stack--skills">Skills</a> •
    <a href="#-system-architecture">Architecture</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-api-endpoints">API Reference</a>
  </p>

  <br />

  <img src="client/public/og-image.jpg" alt="Aniket Kumar — Full-Stack Developer & ML Engineer Banner" width="100%" />
</div>

---

## ✨ Highlights

- **3D Interactive Hero (`Three.js` / `@react-three/fiber`)**: Lazy-loaded WebGL particle field and floating wireframe geometry over a dark `#050810` canvas with CSS fallback orbs and typewriter roles.
- **Dark-Studio Branding & Custom `AK` Logo**: Vector SVG monogram ([`favicon.svg`](client/public/favicon.svg) & [`BrandLogo.jsx`](client/src/components/ui/BrandLogo.jsx)) paired with a studio-lit portrait card in the About section ([`About.jsx`](client/src/components/About.jsx)).
- **Interactive Project Showcases**: Category filtering (`All`, `Mobile & Web`, `AI & Systems`, `Full-Stack`, `Machine Learning`), 3-tab screenshot/UI preview switchers ([`Projects.jsx`](client/src/components/Projects.jsx) & [`ProjectPreview.jsx`](client/src/components/previews/ProjectPreview.jsx)), and live GitHub repository telemetry ([`GithubActivity.jsx`](client/src/components/GithubActivity.jsx)).
- **DSA & Achievements Showcase**: Features [200+ LeetCode problems solved](https://leetcode.com/u/aniket821108/), Smart India Hackathon 2024 nomination, Sci-Arena Hackathon finalist recognition, and 7.67 CGPA at NIT Mizoram ([`About.jsx`](client/src/components/About.jsx), [`Achievements.jsx`](client/src/components/Achievements.jsx), [`Education.jsx`](client/src/components/Education.jsx)).
- **Production Security & Resilience**: Express API with `helmet`, CORS origin rules, `express-rate-limit`, `express-validator`, MongoDB Atlas fallback merging, and optional Nodemailer SMTP alerts.

---

## 🖼️ Live Portfolio Preview

<div align="center">
  <img src="doc/screenshots/portfolio-showcase.jpg" alt="Portfolio Interactive Glassmorphic Project Showcase Card" width="92%" />
  <br />
  <sub><em>Interactive full-width <code>.glass</code> project card with bullet highlights, multi-link action pills, tech tags, and tabbed visual switcher.</em></sub>
</div>

<br />

<table>
  <tr>
    <td align="center" width="32%">
      <img src="client/src/assets/aniket-portrait.webp" alt="Aniket Kumar Dark Studio Portrait" width="180" />
      <br />
      <sub><strong>Developer Portrait Card</strong><br />Dark studio rim-lit profile in <code>About</code></sub>
    </td>
    <td align="center" width="34%">
      <img src="client/public/projects/localnews/home-feed.png" alt="LocalNews Mobile Home Feed" width="165" />
      <br />
      <sub><strong>LocalNews — Home Feed</strong><br />React Native + Expo + TypeScript</sub>
    </td>
    <td align="center" width="34%">
      <img src="client/public/projects/localnews/article-detail.png" alt="LocalNews Article Detail Reader" width="165" />
      <br />
      <sub><strong>LocalNews — Article Reader</strong><br />Scroll progress, themes &amp; offline cache</sub>
    </td>
  </tr>
</table>

---

## 🚀 Featured Projects Showcase

| Project | Category | Status | Links |
| :--- | :--- | :---: | :--- |
| **LocalNews** | `Mobile & Web` | `Completed` | [Live Demo](https://localnewsapp.vercel.app) · [Android APK](https://github.com/aniket821108/LOCAL_NEWS_APP/releases/latest) · [GitHub](https://github.com/aniket821108/LOCAL_NEWS_APP) |
| **VYRONIX** | `AI & Systems` | `In Progress` | [GitHub](https://github.com/aniket821108/Voice-Verified-Intelligent-Operating-System-eXecutor) |
| **INDILEX** | `Machine Learning` | `Completed` | [GitHub](https://github.com/aniket821108/Indilex) |
| **Aerial LandCover Segmentation** | `Machine Learning` | `Completed` | [GitHub](https://github.com/aniket821108/Aerial-LandCover-Segmentation-Mizoram) |
| **E-Shop AI Commerce** | `Full-Stack` | `Completed` | [GitHub](https://github.com/aniket821108/EShop_AI_Powered_E_Commerce_Platform) |
| **Bearing Health Prediction** | `Machine Learning` | `Completed` | [GitHub](https://github.com/aniket821108/Bearing-Health-Prediction) |

<details open>
<summary><strong>📱 1. LocalNews — Cross-Platform Editorial News Reader (Click to collapse)</strong></summary>
<br />

- **Stack:** `React Native`, `Expo`, `TypeScript`, `React Navigation`, `AsyncStorage`, `REST API`, `EAS Build`, `Vercel`
- **Highlights:**
  - Multi-tab mobile & web reader (`Home`, `Explore`, `Bookmarks`, `Profile`, `DetailScreen`) built with TypeScript strict mode.
  - Spaceflight News API v4 integration with abort/timeout handling, skeleton loaders, and graceful retry states.
  - Persistent bookmarks, search history, offline feed caching via `AsyncStorage`, live `expo-network` detection, and Light/Dark/System themes.
  - Dual deployment pipeline: **Vercel Web** (`expo export -p web`) + **Android APK** (`EAS Build`).

<p align="center">
  <img src="client/public/projects/localnews/home-feed.png" alt="LocalNews Home Feed" width="24%" />
  &nbsp;&nbsp;
  <img src="client/public/projects/localnews/article-detail.png" alt="LocalNews Article Detail" width="24%" />
  &nbsp;&nbsp;
  <img src="client/public/projects/localnews/search-focus.png" alt="LocalNews Search Focus" width="40%" />
</p>
</details>

<details>
<summary><strong>🎙️ 2. VYRONIX — Voice-Verified Intelligent OS Executor (Click to expand)</strong></summary>
<br />

- **Repository:** [`aniket821108/Voice-Verified-Intelligent-Operating-System-eXecutor`](https://github.com/aniket821108/Voice-Verified-Intelligent-Operating-System-eXecutor)
- **Stack:** `Python`, `AI Automation`, `Speaker Verification`, `NLP`, `OS Execution`, `Human-in-the-Loop`, `Voice Biometrics`
- **Highlights:**
  - Enforces biometric speaker identity verification before authorizing OS automation (`"Your Voice. Your Authority. Your Computer."`).
  - Translates natural-language voice instructions into structured operating system workflows.
  - Gates sensitive, privileged, or destructive commands behind a Human-in-the-Loop (HITL) approval workflow.
  - Showcased in the portfolio with a 3-tab interactive preview (`Voice Auth` · `OS Executor` · `HITL Gate`).
</details>

<details>
<summary><strong>⚖️ 3. INDILEX — Indian Legal Event Extraction & LLM Benchmark (Click to expand visuals)</strong></summary>
<br />

- **Repository:** [`aniket821108/Indilex`](https://github.com/aniket821108/Indilex)
- **Stack:** `Python`, `PyTorch`, `HuggingFace`, `Qwen2.5`, `Gemma-2`, `DeepSeek-R1`, `vLLM`, `NLP`
- **Highlights:**
  - Curated and audited **762+** court judgments from **7 Indian High Courts** across **3 languages** (Hindi, Assamese, English).
  - Engineered intelligent routing and a three-stage chunking pipeline for 50K+ character documents with checkpointed batch execution.
  - Benchmarked 4 open-source LLMs (`Qwen2.5-7B/14B`, `Gemma-2-9B`, `DeepSeek-R1`) via vLLM tensor-parallel inference and Groq API against Claude reference (`Qwen2.5-14B`: `1.00` case_type EM, `0.92` subject Token F1, `0.88` BERTScore on reasoning).

<table>
  <tr>
    <td align="center" width="33%">
      <img src="client/public/projects/indilex/evaluation-dashboard.png" alt="INDILEX Model Evaluation Dashboard" width="100%" />
      <sub>Model Eval Dashboard</sub>
    </td>
    <td align="center" width="33%">
      <img src="client/public/projects/indilex/summary-dashboard.png" alt="INDILEX Dataset Summary Dashboard" width="100%" />
      <sub>Dataset Summary Stats</sub>
    </td>
    <td align="center" width="33%">
      <img src="client/public/projects/indilex/remedy-heatmap.png" alt="INDILEX Case Type vs Remedy Heatmap" width="100%" />
      <sub>Case Type × Remedy Heatmap</sub>
    </td>
  </tr>
</table>
</details>

<details>
<summary><strong>🛰️ 4. Aerial Image Segmentation & Geospatial AI — Mizoram (Click to expand visuals)</strong></summary>
<br />

- **Repository:** [`aniket821108/Aerial-LandCover-Segmentation-Mizoram`](https://github.com/aniket821108/Aerial-LandCover-Segmentation-Mizoram)
- **Stack:** `PyTorch`, `DeepLabV3+`, `GDAL`, `ResNet-50`, `Google Gemini AI`, `React.js`, `MongoDB`, `OpenCV`
- **Highlights:**
  - Bridged urban-to-rural domain shift on LoveDA using Class-Balanced Self-Training (CBST), lifting rural mIoU from `23.39%` to `27.90%` (`+19.31%` relative gain, `+56.27%` relative Road IoU surge).
  - Built a GDAL Geospatial Engine exporting QGIS/ArcGIS-ready 8-bit GeoTIFF rasters and quantifying surface area in hectares (`0.3m` GSD) across 992 verified outputs.
  - Two-tier multimodal MERN + Python web platform with Google Gemini 1.5 Flash Vision domain guardrails, Split/Opacity comparison sliders, and Recharts analytics.

<table>
  <tr>
    <td align="center" width="33%">
      <img src="client/public/projects/aerial/segmentation-gallery.png" alt="Aerial Terrain Segmentation Gallery" width="100%" />
      <sub>Cross-Terrain Gallery</sub>
    </td>
    <td align="center" width="33%">
      <img src="client/public/projects/aerial/domain-comparison.png" alt="CBST vs Baseline Comparison" width="100%" />
      <sub>4-Way Domain Adaptation</sub>
    </td>
    <td align="center" width="33%">
      <img src="client/public/projects/aerial/iou-gains.png" alt="Per-Class IoU Gains Chart" width="100%" />
      <sub>Per-Class IoU Gains</sub>
    </td>
  </tr>
</table>
</details>

<details>
<summary><strong>🛒 5. E-Shop — AI Powered E-Commerce Platform (Click to expand)</strong></summary>
<br />

- **Repository:** [`aniket821108/EShop_AI_Powered_E_Commerce_Platform`](https://github.com/aniket821108/EShop_AI_Powered_E_Commerce_Platform)
- **Stack:** `React.js`, `Node.js`, `Express.js`, `MongoDB`, `Zustand`, `XGBoost`, `Python`, `Razorpay`
- **Highlights:**
  - Full-stack SPA & REST API powered by React 19, Tailwind CSS, Zustand, TanStack React Query, Express.js, and MongoDB.
  - Integrated an XGBoost v2 churn prediction pipeline (`predict.py` via Python IPC with heuristic fallback) into Admin `ChurnAnalytics`.
  - Features Razorpay & COD multi-step checkout, email OTP verification, Cloudinary media uploads, AI ChatWidget, Visual Search modal, and Leaflet live delivery tracking.
  - Showcased in the portfolio with a 3-tab interactive preview (`Churn AI` · `Storefront` · `Security & Pay`).
</details>

<details>
<summary><strong>⚙️ 6. Bearing Health Prediction & Predictive Maintenance (Click to expand)</strong></summary>
<br />

- **Repository:** [`aniket821108/Bearing-Health-Prediction`](https://github.com/aniket821108/Bearing-Health-Prediction)
- **Stack:** `Python`, `Scikit-Learn`, `XGBoost`, `Django`, `React.js`, `Chart.js`, `Pandas`, `SciPy`
- **Highlights:**
  - Extracted 20 statistical and FFT frequency-domain features (`RMS`, `Kurtosis`, `Skewness`, `Crest_Factor`, `Dominant_Freq`, `Spectral_Centroid`, rolling trends) from vibration signals.
  - Evaluated 5 ML classifiers (Gradient Boosting, XGBoost, Random Forest, SVM, Neural Network) across `Healthy`, `Inner Race Fault`, `Outer Race Fault`, and `Ball Fault`.
  - Served serialized models through a Django REST backend (`/api/health/`, `/api/features/`) consumed by an interactive React + Chart.js frontend.
  - Showcased in the portfolio with a 3-tab interactive preview (`Fault Predictor` · `Signal & FFT` · `Model Compare`).
</details>

---

## 🛠️ Tech Stack & Skills

| Category | Technologies |
| :--- | :--- |
| **Languages** | `Python`, `JavaScript`, `C++`, `TypeScript` |
| **Web & Backend** | `React`, `React Native Web`, `Node.js`, `Express`, `MongoDB`, `Tailwind`, `Django`, `REST APIs` |
| **Mobile & Cross-Platform** | `React Native`, `Expo`, `React Navigation`, `AsyncStorage`, `EAS Build` |
| **Machine Learning** | `Scikit-Learn`, `Pandas`, `NumPy`, `Flask`, `Matplotlib` |
| **Tools & DevOps** | `Git`, `GitHub`, `Linux`, `VS Code`, `Postman`, `Docker`, `ESLint`, `Vercel` |

---

## 🧭 System Architecture

```mermaid
flowchart LR
  Visitor["Visitor Browser"] --> Client["React 18 + Vite + Tailwind + Three.js"]
  Client -->|"GET /api/projects · POST /api/contact"| API["Express API + Helmet + Rate Limit"]
  Client -->|"Live Repos & Events"| GitHub["GitHub REST API"]
  API -->|"Mongoose 8"| DB[("MongoDB Atlas")]
  API -->|"Optional SMTP Alert"| Mail["Nodemailer"]
```

<details>
<summary><strong>📁 Project Structure (Click to expand)</strong></summary>

```text
Aniket_portfolio/
├── package.json                           # Root scripts (install:all, build, start, dev:*)
├── render.yaml                            # Full-stack Render deployment config
├── doc/
│   └── screenshots/
│       └── portfolio-showcase.jpg         # Portfolio showcase preview image
├── client/                                # React 18 + Vite + Tailwind frontend
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── vercel.json
│   ├── public/
│   │   ├── favicon.svg                    # Custom AK monogram vector favicon
│   │   ├── og-image.jpg                   # Social sharing preview banner
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── projects/
│   │       ├── localnews/                 # home-feed.png, article-detail.png, search-focus.png
│   │       ├── indilex/                   # evaluation-dashboard.png, summary-dashboard.png, remedy-heatmap.png
│   │       └── aerial/                    # segmentation-gallery.png, domain-comparison.png, iou-gains.png
│   └── src/
│       ├── App.jsx
│       ├── index.css
│       ├── assets/
│       │   └── aniket-portrait.webp       # Dark-studio formal portrait
│       ├── components/
│       │   ├── Navbar.jsx · Hero.jsx · About.jsx · Skills.jsx
│       │   ├── Projects.jsx · GithubActivity.jsx
│       │   ├── Experience.jsx · Education.jsx · Achievements.jsx
│       │   ├── Contact.jsx · Footer.jsx · NotFound.jsx
│       │   ├── previews/ProjectPreview.jsx
│       │   ├── three/ (HeroScene.jsx, ParticleField.jsx, FloatingShapes.jsx)
│       │   └── ui/ (BrandLogo.jsx, GlassCard.jsx, SectionTitle.jsx, AnimatedText.jsx)
│       ├── hooks/useScrollAnimation.js
│       └── utils/api.js
└── server/                                # Node.js + Express + MongoDB backend
    ├── server.js
    ├── .env.example
    ├── config/db.js
    ├── models/ (Project.js, Skill.js, Contact.js)
    ├── controllers/ (projectController.js, contactController.js)
    ├── routes/ (projectRoutes.js, skillRoutes.js, contactRoutes.js)
    ├── middleware/errorHandler.js
    └── seed/seedData.js
```

</details>

---

## ⚡ Quick Start

<details>
<summary><strong>1. Install Dependencies & Configure Environment</strong></summary>

```bash
# Install both server and client dependencies
npm run install:all

# Copy environment template and set your MONGO_URI
cp server/.env.example server/.env
```

Minimum `server/.env`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portfolio
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Optional Gmail SMTP notifications (for contact form alerts):
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your@gmail.com
SMTP_PASS=your_app_password
OWNER_EMAIL=your@gmail.com
```

</details>

<details>
<summary><strong>2. Seed Database & Run Locally</strong></summary>

```bash
# Seed MongoDB with all 6 projects and skill entries
npm --prefix server run seed

# Terminal 1 — Start Express backend (http://localhost:5000)
npm run dev:server

# Terminal 2 — Start Vite dev server (http://localhost:5173, proxies /api -> :5000)
npm run dev:client
```

</details>

<details>
<summary><strong>3. Production Build & Single-Server Start</strong></summary>

```bash
# Install dependencies and build client/dist/
npm run build

# Serve API + client/dist/ from Express
npm start
```

- **Full-stack on Render (`render.yaml`):** Serves both `/api/*` and static `client/dist/` from a single Node service.
- **Frontend on Vercel (`client/vercel.json`):** Set `VITE_API_URL` (defaults to the Render backend URL in `client/src/utils/api.js`).

</details>

---

## 🔌 API Endpoints

<details>
<summary><strong>View Backend Routes & Contact Payload</strong></summary>

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Server health check |
| `GET` | `/api/projects` | Fetch projects (`?featured=true`, `?category=mobile\|systems\|fullstack\|ml`) |
| `GET` | `/api/projects/:id` | Fetch single project by ID |
| `GET` | `/api/skills` | Fetch all skills sorted by category and order |
| `POST` | `/api/contact` | Validate and store a contact message (+ optional SMTP alert) |
| `GET` | `/api/contact` | List contact submissions (`x-admin-key` header required) |

Example `POST /api/contact` body:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Collaboration",
  "message": "Hey Aniket, I have a project idea we should discuss..."
}
```

</details>

---

<div align="center">
  <sub>Built by <a href="https://github.com/aniket821108">Aniket Kumar</a> · <a href="https://www.linkedin.com/in/aniket-kumar-1225a7284/">LinkedIn</a> · <a href="https://leetcode.com/u/aniket821108/">LeetCode</a> · <a href="https://aniket-portfolio-sable-rho.vercel.app/">Live Portfolio</a></sub>
</div>
