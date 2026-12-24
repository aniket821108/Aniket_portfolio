import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Github,
  X,
  Newspaper,
  ShoppingBag,
  Layers,
  Scale,
  AudioLines,
  Activity,
} from "lucide-react";
import { request, apiConfigured } from "../utils/api";
const groups = ["All", "Mobile", "Full-stack", "Machine learning", "Systems"];
const projects = [
  {
    title: "LocalNews",
    group: "Mobile",
    icon: Newspaper,
    repo: "LOCAL_NEWS_APP",
    live: "https://localnewsapp.vercel.app",
    apk: true,
    description:
      "A news reader for web and mobile that caches 20 stories for offline reading and keeps bookmarks between sessions.",
    tech: ["React Native", "Expo", "TypeScript"],
    shots: [
      "localnews/home-feed",
      "localnews/article-detail",
      "localnews/search-focus",
    ],
  },
  {
    title: "E-Shop",
    live: "https://eshop-d6kk.onrender.com/",
    group: "Full-stack",
    icon: ShoppingBag,
    repo: "EShop_AI_Powered_E_Commerce_Platform",
    description:
      "An online store with verified Razorpay checkout, atomic inventory updates and a dashboard that flags customers at risk of leaving.",
    tech: ["React", "Express", "MongoDB", "XGBoost"],
  },
  {
    title: "AeroSeg AI",
    group: "Machine learning",
    icon: Layers,
    repo: "Aerial-LandCover-Segmentation-Mizoram",
    description:
      "A land-cover mapping tool for aerial images. Adapting the model to rural terrain improved mean IoU from 23.39% to 27.90%.",
    tech: ["PyTorch", "GDAL", "React", "Gemini Vision"],
    shots: [
      "aerial/segmentation-gallery",
      "aerial/domain-comparison",
      "aerial/iou-gains",
    ],
  },
  {
    title: "INDILEX",
    group: "Machine learning",
    icon: Scale,
    repo: "Indilex",
    description:
      "A benchmark comparing four language models on legal event extraction from 762+ judgments across seven Indian High Courts and three languages.",
    tech: ["Python", "PyTorch", "vLLM"],
    shots: [
      "indilex/evaluation-dashboard",
      "indilex/summary-dashboard",
      "indilex/remedy-heatmap",
    ],
  },
  {
    title: "VYRONIX",
    group: "Systems",
    icon: AudioLines,
    repo: "Voice-Verified-Intelligent-Operating-System-eXecutor",
    description:
      "A desktop assistant that checks speaker identity before running voice commands and asks for explicit approval for sensitive actions. In development.",
    tech: ["Python", "Speaker verification", "NLP"],
  },
  {
    title: "Bearing Health Prediction",
    group: "Machine learning",
    icon: Activity,
    repo: "Bearing-Health-Prediction",
    description:
      "A monitoring dashboard and prediction API that use 20 vibration features to distinguish healthy bearings from three types of faults.",
    tech: ["Python", "Django", "React", "SciPy"],
  },
].map((p) => ({ ...p, url: "https://github.com/aniket821108/" + p.repo }));

function Gallery({ title, shots }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const label = (key) => key.split("/")[1].replaceAll("-", " ");
  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        Preview
      </button>
      <dialog
        ref={dialog}
        aria-label={title + " screenshots"}
        onClose={() => setOpen(false)}
      >
        <div className="bar">
          <b>{title}</b>
          <button
            aria-label="Close preview"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        {open && (
          <img
            src={"/projects/" + shots[index] + ".png"}
            alt={title + " " + label(shots[index])}
          />
        )}
        <div className="filters">
          {shots.map((key, i) => (
            <button
              key={key}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {label(key)}
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}

export default function Projects() {
  const [group, setGroup] = useState("All");
  const [items, setItems] = useState(projects);
  useEffect(() => {
    // Keep the curated entries available while the API wakes up.
    if (!apiConfigured) return;
    request("projects")
      .then(({ data }) => {
        if (!Array.isArray(data)) return;
        const extra = data
          .filter(
            (p) =>
              /^https:\/\/github\.com\/[\w-]+\/[\w.-]+$/.test(p.githubUrl) &&
              !projects.some(
                (x) => x.url.toLowerCase() === p.githubUrl.toLowerCase(),
              ) &&
              typeof p.title === "string" &&
              typeof p.description === "string" &&
              Array.isArray(p.techStack),
          )
          .map((p) => ({
            title: p.title,
            description: p.description,
            url: p.githubUrl,
            repo: p.githubUrl.split("/").pop(),
            tech: p.techStack.map(String),
            icon: Github,
            group:
              {
                mobile: "Mobile",
                systems: "Systems",
                fullstack: "Full-stack",
                ml: "Machine learning",
              }[p.category] || "Other",
          }));
        setItems([...projects, ...extra]);
      })
      .catch(() => {
        /* The local catalog remains available offline. */
      });
  }, []);
  return (
    <section id="projects">
      <small>01 / Portfolio</small>
      <div className="heading">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="filters">
          {groups.map((name) => (
            <button
              aria-pressed={group === name}
              key={name}
              onClick={() => setGroup(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div className="cards">
        {items
          .filter((p) => group === "All" || group === p.group)
          .map(
            ({
              title,
              group,
              icon: Icon,
              tech,
              description,
              url,
              live,
              apk,
              shots,
            }) => (
              <article className="card" key={url}>
                <div className="bar">
                  <Icon size={30} />
                  <small>{group}</small>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="tags">
                  {tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="links">
                  <a href={url} aria-label={title + " source code"}>
                    <Github /> Code
                  </a>
                  {live && (
                    <a href={live}>
                      Live demo <ArrowUpRight />
                    </a>
                  )}
                  {apk && (
                    <a href={url + "/releases/latest"}>
                      APK <ArrowUpRight />
                    </a>
                  )}
                  {shots && <Gallery title={title} shots={shots} />}
                </div>
              </article>
            ),
          )}
      </div>
    </section>
  );
}
