require("dotenv").config({
  path: require("node:path").join(__dirname, "../.env"),
});

const Project = require("../../client/backend/models/Project");
const Skill = require("../../client/backend/models/Skill");

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/portfolio";

const projects = [
  {
    title: "LocalNews",
    description:
      "A cross-platform editorial news reader app built with React Native, Expo, and TypeScript, featuring offline caching, persistent bookmarks, dark/light themes, and live search.",
    longDescription:
      "Cross-platform mobile and web editorial news reader featuring a multi-tab navigation architecture, Spaceflight News API v4 integration with abort/timeout handling, offline AsyncStorage caching with live network awareness, dynamic Light/Dark/System themes, and dual production pipelines for Vercel Web and EAS Android APK.",
    highlights: [
      "Built a multi-tab mobile & web news reader (Home, Explore, Bookmarks, Profile, plus an immersive DetailScreen) using React Navigation (bottom-tabs + native-stack) and TypeScript strict mode.",
      "Integrated the Spaceflight News API v4 (articles, blogs, reports, and verified publisher directory) with timeout/abort handling, skeleton loaders, and graceful error/retry states.",
      "Implemented persistent bookmarks, search history, and offline feed caching via AsyncStorage alongside live connectivity detection (expo-network).",
      "Added Light, Dark, and System theme switching (useColorScheme + expo-system-ui), reading-time estimates, scroll progress indicator, related stories, and native sharing.",
      "Configured and shipped dual deployment pipelines: a live web version on Vercel (expo export -p web) and a standalone installable Android APK (EAS Build).",
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React Navigation",
      "AsyncStorage",
      "REST API",
      "EAS Build",
      "Vercel",
    ],
    category: "mobile",
    githubUrl: "https://github.com/aniket821108/LOCAL_NEWS_APP",
    liveUrl: "https://localnewsapp.vercel.app",
    apkUrl: "https://github.com/aniket821108/LOCAL_NEWS_APP/releases/latest",
    imageUrl: "/projects/localnews/home-feed.png",
    screenshots: [
      { src: "/projects/localnews/home-feed.png", label: "Home Feed" },
      {
        src: "/projects/localnews/article-detail.png",
        label: "Article Detail",
      },
      { src: "/projects/localnews/search-focus.png", label: "Live Search" },
    ],
    featured: true,
    order: 1,
    status: "Completed",
  },
  {
    title: "VYRONIX — Voice-Verified Intelligent OS Executor",
    description:
      "A secure, voice-authenticated AI desktop automation system combining speaker identity verification, natural-language OS command execution, and human-in-the-loop approval for sensitive actions.",
    longDescription:
      "VYRONIX integrates biometric speaker identity verification with natural-language operating system command execution and human-in-the-loop (HITL) approval gates so sensitive desktop actions remain strictly under verified owner authority.",
    highlights: [
      'Enforces voice biometric speaker identity verification before authorizing automated OS actions ("Your Voice. Your Authority. Your Computer.").',
      "Translates natural-language voice instructions into structured operating system automation workflows across desktop tasks.",
      "Gates sensitive, privileged, or destructive commands behind a Human-in-the-Loop (HITL) confirmation workflow.",
      "Separates routine desktop automation from confirmation-required system operations for safe local execution.",
    ],
    techStack: [
      "Python",
      "AI Automation",
      "Speaker Verification",
      "NLP",
      "OS Execution",
      "Human-in-the-Loop",
      "Voice Biometrics",
    ],
    category: "systems",
    githubUrl:
      "https://github.com/aniket821108/Voice-Verified-Intelligent-Operating-System-eXecutor",
    previewType: "vyronix",
    featured: true,
    order: 2,
    status: "In Progress",
  },
  {
    title: "INDILEX — Legal Event Extraction & LLM Benchmark",
    description:
      "End-to-end NLP & LLM benchmark extracting structured legal events from 762+ Indian High Court judgments across 7 courts and 3 languages using a 4E (Entity-Event-Evidence-Evaluation) framework.",
    longDescription:
      "Engineered during research internship at IIT Patna. The pipeline automates legal event extraction from 762+ raw judgments across 7 High Courts in Hindi, Assamese, and English. Implemented intelligent document routing with a three-stage chunking pipeline for 50K+ character documents, vLLM tensor-parallel inference, and automated evaluation using Exact Match, Token F1, ROUGE, and BERTScore.",
    highlights: [
      "Curated and audited 762+ raw judgments across 7 Indian High Courts (Chhattisgarh, Allahabad, Delhi, MP, Patna, Jharkhand, Gauhati) in Hindi, Assamese, and English.",
      "Engineered an intelligent routing and three-stage chunking pipeline for long judgments (50K+ chars) with checkpointed batch processing and resume-on-failure.",
      "Benchmarked 4 open-source LLMs (Qwen2.5-7B, Qwen2.5-14B, Gemma-2-9B, DeepSeek-R1) via vLLM tensor-parallel inference and Groq API against Claude ground truth.",
      "Evaluated using Exact Match, Token F1, ROUGE-1/2/L, and BERTScore — Qwen2.5-14B achieved 1.00 EM on case_type, 0.92 Token F1 on subject, and 0.88 BERTScore on reasoning.",
    ],
    techStack: [
      "Python",
      "PyTorch",
      "HuggingFace",
      "Qwen2.5",
      "Gemma-2",
      "DeepSeek-R1",
      "vLLM",
      "NLP",
    ],
    category: "ml",
    githubUrl: "https://github.com/aniket821108/Indilex",
    imageUrl: "/projects/indilex/evaluation-dashboard.png",
    screenshots: [
      {
        src: "/projects/indilex/evaluation-dashboard.png",
        label: "Model Eval",
      },
      {
        src: "/projects/indilex/summary-dashboard.png",
        label: "Dataset Stats",
      },
      {
        src: "/projects/indilex/remedy-heatmap.png",
        label: "Remedy Heatmap",
      },
    ],
    featured: true,
    order: 3,
    status: "Completed",
  },
  {
    title: "Aerial Image Segmentation & Geospatial AI",
    description:
      "Unsupervised Domain Adaptation (Urban to Rural) with DeepLabV3+ ResNet-50 and a GDAL Geospatial Engine on the LoveDA benchmark for Mizoram terrain, paired with a MERN + Gemini Vision web platform.",
    longDescription:
      "B.Tech Capstone Project at NIT Mizoram. Bridges urban-to-rural remote sensing domain gap using Class-Balanced Self-Training (CBST), achieving +19.31% relative mIoU surge. Features GDAL geospatial raster generation (8-bit GeoTIFF with color tables) calculating real-world surface area in hectares. Includes a full-stack MERN + Python web app with multimodal AI domain verification via Google Gemini 1.5 Flash Vision.",
    highlights: [
      "Bridged urban-to-rural domain shift using Class-Balanced Self-Training (CBST), lifting rural mIoU from 23.39% to 27.90% (+19.31% relative gain, +56.27% relative Road IoU surge).",
      "Built a GDAL Geospatial Engine exporting QGIS/ArcGIS-ready 8-bit GeoTIFF rasters and quantifying physical land-cover area in hectares (0.3m GSD) across 992 verified outputs.",
      "Shipped a two-tier multimodal web app (React + Express + MongoDB + Python ML) with Google Gemini 1.5 Flash Vision domain guardrails filtering out-of-domain uploads.",
      "Implemented interactive Split Comparison and Opacity Blend sliders, Recharts land-use analytics, and persistent MongoDB scan history.",
    ],
    techStack: [
      "PyTorch",
      "DeepLabV3+",
      "GDAL",
      "ResNet-50",
      "Google Gemini AI",
      "React.js",
      "MongoDB",
      "OpenCV",
    ],
    category: "ml",
    githubUrl:
      "https://github.com/aniket821108/Aerial-LandCover-Segmentation-Mizoram",
    imageUrl: "/projects/aerial/segmentation-gallery.png",
    screenshots: [
      {
        src: "/projects/aerial/segmentation-gallery.png",
        label: "Terrain Gallery",
      },
      {
        src: "/projects/aerial/domain-comparison.png",
        label: "CBST vs Baseline",
      },
      { src: "/projects/aerial/iou-gains.png", label: "IoU Gains" },
    ],
    featured: true,
    order: 4,
    status: "Completed",
  },
  {
    title: "E-Shop — AI Powered E-Commerce Platform",
    description:
      "Full-stack MERN e-commerce platform integrating an XGBoost customer churn prediction engine into an Admin Analytics Dashboard, alongside OTP authentication, AI chat, and Razorpay checkout.",
    longDescription:
      "A production-grade e-commerce platform built with React 19, Zustand, TanStack React Query, Express.js, and MongoDB. Features OTP authentication, Cloudinary media management, Razorpay checkout, live delivery map, AI chat widget, and an XGBoost v2 churn prediction pipeline invoked via Python IPC with heuristic fallback.",
    highlights: [
      "Built a decoupled SPA and REST API with React 19, Tailwind CSS, Zustand, TanStack React Query, Node.js, Express.js, and MongoDB (Mongoose).",
      "Integrated an XGBoost v2 churn prediction pipeline (Python subprocess IPC with heuristic fallback) flagging at-risk customer segments in Admin ChurnAnalytics.",
      "Implemented multi-step checkout (Razorpay & COD), email OTP verification, Cloudinary media uploads, Visual Search modal, AI ChatWidget, and Leaflet delivery tracking.",
      "Hardened security with JWT (HTTP-only cookies + Bearer tokens), Helmet, XSS/Mongo sanitization, HPP, rate limiting, and Zod/express-validator schemas.",
    ],
    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Zustand",
      "XGBoost",
      "Python",
      "Razorpay",
    ],
    category: "fullstack",
    githubUrl:
      "https://github.com/aniket821108/EShop_AI_Powered_E_Commerce_Platform",
    previewType: "eshop",
    featured: true,
    order: 5,
    status: "Completed",
  },
  {
    title: "Bearing Health Prediction & Predictive Maintenance",
    description:
      "End-to-end industrial predictive maintenance system combining time/frequency-domain vibration signal analysis, multi-class fault classification, a Django REST inference API, and a React + Chart.js dashboard.",
    longDescription:
      "An end-to-end predictive maintenance system combining time and frequency-domain vibration signal analysis (20 engineered features including RMS, Kurtosis, Skewness, Crest Factor, Dominant Frequency, Spectral Centroid), 5 evaluated ML models (Gradient Boosting, XGBoost, Random Forest, SVM, Neural Network), a Django REST API, and a React + Chart.js monitoring dashboard.",
    highlights: [
      "Extracted 20 statistical and FFT frequency-domain features (RMS, Kurtosis, Skewness, Crest Factor, Dominant Frequency, Spectral Centroid, rolling trends) from vibration signals.",
      "Evaluated 5 ML models (Gradient Boosting, XGBoost, Random Forest, SVM, Neural Network) classifying Healthy, Inner Race, Outer Race, and Ball Fault states.",
      "Served serialized scikit-learn/joblib models and feature metadata via a Django REST backend (/api/health/, /api/features/).",
      "Built an interactive React + Chart.js monitoring frontend with live demo scenarios, 20-feature manual predictor inputs, and model comparison mode.",
    ],
    techStack: [
      "Python",
      "Scikit-Learn",
      "XGBoost",
      "Django",
      "React.js",
      "Chart.js",
      "Pandas",
      "SciPy",
    ],
    category: "ml",
    githubUrl: "https://github.com/aniket821108/Bearing-Health-Prediction",
    previewType: "bearing",
    featured: true,
    order: 6,
    status: "Completed",
  },
];

const skills = [
  // Languages
  { name: "Python", category: "language", proficiency: 90, order: 1 },
  {
    name: "JavaScript (ES6+)",
    category: "language",
    proficiency: 88,
    order: 2,
  },
  { name: "C++", category: "language", proficiency: 85, order: 3 },
  { name: "TypeScript", category: "language", proficiency: 86, order: 4 },

  // Web
  { name: "React.js", category: "web", proficiency: 88, order: 1 },
  { name: "React Native Web", category: "web", proficiency: 84, order: 2 },
  { name: "Node.js", category: "web", proficiency: 85, order: 3 },
  { name: "Express.js", category: "web", proficiency: 85, order: 4 },
  { name: "MongoDB", category: "web", proficiency: 82, order: 5 },
  { name: "Tailwind CSS", category: "web", proficiency: 90, order: 6 },
  { name: "Django", category: "web", proficiency: 75, order: 7 },
  { name: "REST APIs", category: "web", proficiency: 88, order: 8 },

  // Mobile / Cross-Platform
  { name: "React Native", category: "mobile", proficiency: 86, order: 1 },
  { name: "Expo", category: "mobile", proficiency: 86, order: 2 },
  { name: "React Navigation", category: "mobile", proficiency: 84, order: 3 },
  { name: "AsyncStorage", category: "mobile", proficiency: 85, order: 4 },
  { name: "EAS Build", category: "mobile", proficiency: 82, order: 5 },

  // ML
  { name: "Scikit-Learn", category: "ml", proficiency: 87, order: 1 },
  { name: "Pandas", category: "ml", proficiency: 90, order: 2 },
  { name: "NumPy", category: "ml", proficiency: 88, order: 3 },
  { name: "XGBoost", category: "ml", proficiency: 78, order: 4 },

  // Tools & DevOps
  { name: "Git", category: "tools", proficiency: 90, order: 1 },
  { name: "GitHub", category: "tools", proficiency: 90, order: 2 },
  { name: "Docker", category: "tools", proficiency: 80, order: 3 },
  { name: "ESLint", category: "tools", proficiency: 85, order: 4 },
  { name: "Vercel", category: "tools", proficiency: 88, order: 5 },
];

const seed = async () => {
  try {
    await Project.db.openUri(MONGO_URI);
    console.log("Connected to MongoDB");

    await Project.deleteMany();
    await Skill.deleteMany();
    console.log("Cleared existing data");

    await Project.insertMany(projects);
    await Skill.insertMany(skills);
    console.log(
      `✅ Seeded ${projects.length} projects and ${skills.length} skills`,
    );

    process.exit(0);
  } catch {
    console.error("Seed failed. Check database configuration.");
    process.exit(1);
  }
};

seed();
