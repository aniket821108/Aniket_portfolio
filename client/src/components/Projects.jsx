import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ExternalLink,
  Github,
  Layers,
  Brain,
  Smartphone,
  Cpu,
  Download,
  ArrowUpRight,
  Filter,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import SectionTitle from "./ui/SectionTitle";
import { fetchProjects } from "../utils/api";
import GithubActivity from "./GithubActivity";
import ProjectPreview, { PREVIEW_TABS } from "./previews/ProjectPreview";

const FALLBACK = [
  {
    _id: "localnews",
    title: "LocalNews",
    category: "mobile",
    featured: true,
    description:
      "A cross-platform editorial news reader app built with React Native, Expo, and TypeScript, featuring offline caching, persistent bookmarks, dark/light themes, and live search.",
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
    status: "Completed",
  },
  {
    _id: "vyronix",
    title: "VYRONIX — Voice-Verified Intelligent OS Executor",
    category: "systems",
    featured: true,
    description:
      "A secure, voice-authenticated AI desktop automation system combining speaker identity verification, natural-language OS command execution, and human-in-the-loop approval for sensitive actions.",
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
    githubUrl:
      "https://github.com/aniket821108/Voice-Verified-Intelligent-Operating-System-eXecutor",
    previewType: "vyronix",
    status: "In Progress",
  },
  {
    _id: "indilex",
    title: "INDILEX — Legal Event Extraction & LLM Benchmark",
    category: "ml",
    featured: true,
    description:
      "End-to-end NLP & LLM benchmark extracting structured legal events from 762+ Indian High Court judgments across 7 courts and 3 languages using a 4E (Entity-Event-Evidence-Evaluation) framework.",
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
    status: "Completed",
  },
  {
    _id: "aerial",
    title: "Aerial Image Segmentation & Geospatial AI",
    category: "ml",
    featured: true,
    description:
      "Unsupervised Domain Adaptation (Urban to Rural) with DeepLabV3+ ResNet-50 and a GDAL Geospatial Engine on the LoveDA benchmark for Mizoram terrain, paired with a MERN + Gemini Vision web platform.",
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
    status: "Completed",
  },
  {
    _id: "eshop",
    title: "E-Shop — AI Powered E-Commerce Platform",
    category: "fullstack",
    featured: true,
    description:
      "Full-stack MERN e-commerce platform integrating an XGBoost customer churn prediction engine into an Admin Analytics Dashboard, alongside OTP authentication, AI chat, and Razorpay checkout.",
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
    githubUrl:
      "https://github.com/aniket821108/EShop_AI_Powered_E_Commerce_Platform",
    previewType: "eshop",
    status: "Completed",
  },
  {
    _id: "bearing",
    title: "Bearing Health Prediction & Predictive Maintenance",
    category: "ml",
    featured: true,
    description:
      "End-to-end industrial predictive maintenance system combining time/frequency-domain vibration signal analysis, multi-class fault classification, a Django REST inference API, and a React + Chart.js dashboard.",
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
    githubUrl: "https://github.com/aniket821108/Bearing-Health-Prediction",
    previewType: "bearing",
    status: "Completed",
  },
];

const TABS = [
  { key: "all", label: "All" },
  { key: "mobile", label: "Mobile & Web" },
  { key: "systems", label: "AI & Systems" },
  { key: "fullstack", label: "Full-Stack" },
  { key: "ml", label: "Machine Learning" },
];

const CATEGORY_ICON = {
  fullstack: Layers,
  ml: Brain,
  mobile: Smartphone,
  systems: Cpu,
};
const CATEGORY_LABEL = {
  fullstack: "Full-Stack",
  ml: "Machine Learning",
  mobile: "Mobile & Web",
  systems: "AI & Systems",
};
const CATEGORY_COLOR = {
  fullstack: "from-accent/25 to-blue-500/10 border-accent/25",
  ml: "from-cyan-accent/25 to-teal-500/10 border-cyan-accent/25",
  mobile: "from-sky-500/25 to-indigo-500/10 border-sky-500/25",
  systems: "from-violet-500/25 to-fuchsia-500/10 border-violet-500/25",
};
const ACCENT_COLOR = {
  fullstack: "text-accent-light",
  ml: "text-cyan-accent",
  mobile: "text-sky-400",
  systems: "text-violet-400",
};
const STAGE_GRADIENT = {
  fullstack: "from-indigo-950/65 via-surface-1 to-purple-950/65",
  ml: "from-cyan-950/65 via-surface-1 to-teal-950/65",
  mobile: "from-sky-950/65 via-surface-1 to-indigo-950/65",
  systems: "from-violet-950/65 via-surface-1 to-fuchsia-950/65",
};
const STAGE_GLOW = {
  fullstack: "from-accent/35",
  ml: "from-cyan-accent/30",
  mobile: "from-sky-400/35",
  systems: "from-violet-400/35",
};
const TAB_ACTIVE_STYLE = {
  fullstack: "bg-accent/20 text-accent-light border border-accent/35",
  ml: "bg-cyan-accent/20 text-cyan-accent border border-cyan-accent/35",
  mobile: "bg-sky-500/20 text-sky-300 border border-sky-400/35",
  systems: "bg-violet-500/20 text-violet-300 border border-violet-400/35",
};
const BORDER_GLOW = {
  fullstack: "hover:shadow-[0_0_30px_rgba(124,90,240,0.15)]",
  ml: "hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]",
  mobile: "hover:shadow-[0_0_30px_rgba(56,189,248,0.15)]",
  systems: "hover:shadow-[0_0_30px_rgba(167,139,250,0.16)]",
};
const STATUS_COLOR = {
  Completed: "bg-green-500/15 text-green-400 border-green-500/20",
  "In Progress": "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  "Open Source": "bg-blue-500/15 text-blue-400 border-blue-500/20",
};

function matchKey(project) {
  const title = (project.title || "").toLowerCase();
  const url = (project.githubUrl || "").toLowerCase();
  if (title.includes("localnews") || url.includes("local_news_app"))
    return "localnews";
  if (title.includes("vyronix") || url.includes("voice-verified"))
    return "vyronix";
  if (title.includes("indilex") || url.includes("indilex")) return "indilex";
  if (title.includes("aerial") || url.includes("aerial-landcover"))
    return "aerial";
  if (
    title.includes("e-shop") ||
    url.includes("eshop") ||
    url.includes("ecommerce-churn")
  ) {
    return "eshop";
  }
  if (
    title.includes("bearing") ||
    title.includes("predictive maintenance") ||
    url.includes("bearing-health")
  ) {
    return "bearing";
  }
  return url.replace(/\/+$/, "") || title.trim() || project._id;
}

/**
 * Merge API records with curated FALLBACK entries so every project keeps its
 * up-to-date repository links, highlights, and interactive showcase visuals
 * even before the remote MongoDB database is re-seeded, without duplicates.
 */
function mergeProjects(apiProjects, fallbackProjects) {
  const apiMap = new Map(apiProjects.map((item) => [matchKey(item), item]));
  const seen = new Set();

  const curated = fallbackProjects.map((local) => {
    const key = matchKey(local);
    seen.add(key);
    const remote = apiMap.get(key);
    if (!remote) return local;
    return {
      ...remote,
      ...local,
      _id: remote._id || local._id,
    };
  });

  const extraRemote = apiProjects.filter((item) => !seen.has(matchKey(item)));
  return [...curated, ...extraRemote];
}

function ProjectCard({ project, index }) {
  const [activeShot, setActiveShot] = useState(0);

  const Icon = CATEGORY_ICON[project.category] || Layers;
  const catColor = CATEGORY_COLOR[project.category] || CATEGORY_COLOR.fullstack;
  const accentColor = ACCENT_COLOR[project.category] || "text-accent-light";
  const stageGradient =
    STAGE_GRADIENT[project.category] || STAGE_GRADIENT.fullstack;
  const stageGlow = STAGE_GLOW[project.category] || STAGE_GLOW.fullstack;
  const tabActiveStyle =
    TAB_ACTIVE_STYLE[project.category] || TAB_ACTIVE_STYLE.fullstack;
  const borderGlow = BORDER_GLOW[project.category] || "";
  const statusStyle = STATUS_COLOR[project.status] || STATUS_COLOR.Completed;

  const screenshots = project.screenshots?.length ? project.screenshots : [];
  const hasScreenshots = screenshots.length > 0;
  const previewTabs = PREVIEW_TABS[project.previewType] || [];
  const hasInteractivePreview = previewTabs.length > 0;
  const hasShowcase = hasScreenshots || hasInteractivePreview;
  const switcherLabels = hasScreenshots
    ? screenshots.map((s) => s.label)
    : previewTabs;
  const currentShot = screenshots[activeShot] || screenshots[0];

  const actionLinks = (
    <div className="flex flex-wrap gap-2.5 mb-6">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-xs bg-accent/15 text-accent-light border border-accent/25 hover:bg-accent/25 transition-all duration-200"
        >
          <ExternalLink size={13} />
          Live Web Demo
        </a>
      )}
      {project.apkUrl && (
        <a
          href={project.apkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-xs bg-sky-500/15 text-sky-300 border border-sky-500/25 hover:bg-sky-500/25 transition-all duration-200"
        >
          <Download size={13} />
          Android APK
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-mono text-xs glass text-text-secondary hover:text-text-primary hover:border-border-light transition-all duration-200"
        >
          <Github size={13} />
          GitHub
        </a>
      )}
    </div>
  );

  const cardDetails = (
    <div className="flex-1 min-w-0 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-1">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-1">
              <span
                className={`font-mono text-xs ${accentColor} tracking-widest`}
              >
                {CATEGORY_LABEL[project.category] || project.category}
              </span>
              {project.status && (
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full border ${statusStyle}`}
                >
                  {project.status}
                </span>
              )}
            </div>
            <h3 className="font-display text-xl md:text-2xl font-bold text-text-primary mt-0.5">
              {project.title}
            </h3>
          </div>
          <div className="flex gap-2 flex-shrink-0 mt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-text-primary transition-colors p-1.5 rounded-lg hover:bg-white/5"
                aria-label={`${project.title} GitHub Repository`}
                title="GitHub Repository"
              >
                <Github size={18} />
              </a>
            )}
            {project.apkUrl && (
              <a
                href={project.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-sky-400 transition-colors p-1.5 rounded-lg hover:bg-white/5"
                aria-label={`${project.title} Android APK Download`}
                title="Download Android APK"
              >
                <Download size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent-light transition-colors p-1.5 rounded-lg hover:bg-white/5"
                aria-label={`${project.title} Live Web Demo`}
                title="Live Web Demo"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <p className="font-body text-text-secondary leading-relaxed mt-3 mb-5">
          {project.description}
        </p>

        {project.highlights?.length > 0 && (
          <ul className="flex flex-col gap-2 mb-6">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex gap-2.5 text-text-secondary font-body text-xs sm:text-sm leading-relaxed"
              >
                <span className={`flex-shrink-0 ${accentColor} mt-[2px]`}>
                  ▸
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div>
        {actionLinks}

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-3 py-1 rounded-full bg-surface-2 text-text-muted border border-border hover:border-border-light hover:text-text-secondary transition-colors duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 44 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        delay: index * 0.08,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`glass rounded-2xl p-6 sm:p-8 md:p-10 hover:border-white/10 transition-all duration-500 group relative overflow-hidden ${borderGlow} ${
        hasShowcase ? "md:col-span-2" : ""
      }`}
    >
      {/* Hover gradient overlay */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br ${catColor} pointer-events-none rounded-2xl`}
      />

      {hasShowcase ? (
        <div className="relative flex flex-col lg:flex-row gap-8 items-stretch">
          {cardDetails}

          {/* Interactive Screenshot / UI Showcase */}
          <div className="lg:w-[42%] xl:w-[40%] flex flex-col gap-3 flex-shrink-0">
            <div
              className={`flex-1 rounded-xl overflow-hidden relative border border-white/10 bg-gradient-to-br ${stageGradient} p-4 sm:p-5 flex items-center justify-center min-h-[280px] sm:min-h-[340px] group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-500`}
            >
              <div
                className={`absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] ${stageGlow} via-transparent to-transparent pointer-events-none`}
              />
              {hasScreenshots ? (
                <img
                  src={currentShot.src}
                  alt={`${project.title} — ${currentShot.label}`}
                  loading="lazy"
                  className="relative z-10 max-h-[300px] sm:max-h-[360px] w-auto max-w-full object-contain rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.55)] border border-white/10 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              ) : (
                <div className="relative z-10 w-full">
                  <ProjectPreview
                    previewType={project.previewType}
                    activeTab={activeShot}
                  />
                </div>
              )}
            </div>

            {switcherLabels.length > 1 && (
              <div className="grid grid-cols-3 gap-2">
                {switcherLabels.map((label, idx) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveShot(idx)}
                    className={`px-2.5 py-2 rounded-lg font-mono text-[11px] truncate transition-all duration-200 ${
                      activeShot === idx
                        ? tabActiveStyle
                        : "glass text-text-muted hover:text-text-secondary hover:border-border-light"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="relative flex flex-col gap-6 h-full">
          {/* Fallback Thumbnail Area */}
          <div className="w-full h-48 md:h-56 rounded-xl overflow-hidden relative group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-all duration-500">
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stageGradient} opacity-80 group-hover:scale-105 transition-transform duration-700 ease-out`}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon
                size={48}
                className={`${accentColor} opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500`}
              />
            </div>
          </div>

          {cardDetails}
        </div>
      )}
    </motion.article>
  );
}

export default function Projects() {
  const [projects, setProjects] = useState(FALLBACK);
  const [activeTab, setActiveTab] = useState("all");
  const { ref, inView } = useScrollAnimation();

  useEffect(() => {
    fetchProjects()
      .then(({ data }) => {
        if (data.data?.length) {
          setProjects(mergeProjects(data.data, FALLBACK));
        }
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <section id="projects" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={3} label="Projects" inView={inView} />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 mb-10 -mt-6"
        >
          <Filter size={14} className="text-text-muted mr-1" />
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-lg font-mono text-xs transition-all duration-300 ${
                activeTab === tab.key
                  ? "bg-accent/15 text-accent-light border border-accent/25"
                  : "glass text-text-muted hover:text-text-secondary hover:border-border-light"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Project cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {filtered.map((project, i) => (
              <ProjectCard
                key={project._id || project.title}
                project={project}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Live GitHub Telemetry & Open Source Activity */}
        <GithubActivity />

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/aniket821108"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-body text-sm text-text-secondary hover:text-accent-light transition-colors duration-200 group"
          >
            <Github size={16} />
            View more on GitHub
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
