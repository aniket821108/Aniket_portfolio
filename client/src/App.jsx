import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Github,
  Linkedin,
  MapPin,
  Menu,
  X,
  Code2,
  Mail,
} from "lucide-react";
import portrait from "./assets/aniket-portrait.webp";
import Contact, { address } from "./components/Contact";
import Projects from "./components/Projects";

const links = ["Home", "Projects", "Experience", "About", "Contact"];
const resume =
  "https://drive.google.com/file/d/1CtBGMVDOIchXxkcpVCnsiqMew4sN006b/view?usp=sharing";
const leetcode = "https://leetcode.com/u/aniket821108/";
function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const toggle = useRef(null);
  useEffect(() => {
    function track() {
      const current = links.filter(
        (label) =>
          document.getElementById(label.toLowerCase()).getBoundingClientRect()
            .top <=
          innerHeight * 0.33,
      );
      setActive(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 2
          ? "Contact"
          : current.at(-1) || "Home",
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggle.current.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Aniket Kumar, home"
        >
          AK<span>.</span>
        </a>
        <button
          className="toggle"
          ref={toggle}
          aria-label="Navigation menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {links.map((label) => (
            <a
              key={label}
              aria-current={active === label ? "location" : undefined}
              onClick={() => setOpen(false)}
              href={"#" + label.toLowerCase()}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="btn resume" href={resume}>
          Résumé <ArrowUpRight />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" tabIndex={-1}>
      <div className="intro">
        <small>
          <MapPin /> Aizawl, Mizoram · India
        </small>
        <h1>
          Aniket Kumar<span>.</span>
        </h1>
        <strong>
          Full-stack developer <span>&amp;</span> ML engineer
        </strong>
        <p>
          I build web and mobile apps with React and Node.js, and train machine
          learning models for problems ranging from legal text analysis to land
          mapping.
        </p>
        <div className="actions">
          <a className="btn primary" href="#projects">
            View projects <ArrowDown />
          </a>
          <a className="btn" href="#contact">
            Get in touch <ArrowUpRight />
          </a>
        </div>
        <div className="social">
          <a href="https://github.com/aniket821108" aria-label="GitHub">
            <Github />
          </a>
          <a
            href="https://www.linkedin.com/in/aniket-kumar-1225a7284/"
            aria-label="LinkedIn"
          >
            <Linkedin />
          </a>
          <a href={leetcode} aria-label="LeetCode">
            <Code2 />
          </a>
          <a href={"mailto:" + address} aria-label="Email Aniket">
            <Mail />
          </a>
        </div>
      </div>
      <div className="photo">
        <img src={portrait} width="720" height="964" alt="Aniket Kumar" />
      </div>
    </section>
  );
}
const jobs = [
  [
    "IIT Patna",
    "May – Jul 2026",
    "Legal NLP & dataset engineering",
    "I built Python pipelines to validate and structure Bhojpuri and Maithili news and legal texts. I also fine-tuned models for headline generation and summarization.",
    "1MfVA7d5bTa9YMkfA7s2addC__XGfnE-4",
  ],
  [
    "IIT Guwahati",
    "Dec 2025 – Jan 2026",
    "Machine learning & predictive maintenance",
    "I extracted 20 features from vibration signals and compared five classifiers across four bearing conditions to detect early signs of mechanical failure.",
    "1ItJIXZ5qXxuA9u4_s7ADyJXLDzrtu7N9",
  ],
];
const skills = {
  Languages: "Python, JavaScript, TypeScript, C++, SQL",
  "Web & mobile":
    "React, React Native, Expo, Node.js, Express, FastAPI, REST APIs",
  "Data & security": "MongoDB, MySQL, Mongoose, JWT, role-based access control",
  "Machine learning": "PyTorch, scikit-learn, XGBoost, vLLM, NumPy, Pandas",
  "Tools & deployment": "Git, Docker, Linux, Vercel, Render, EAS Build",
};
function Background() {
  return (
    <>
      <section id="experience">
        <small>02 / Research</small>
        <h2>
          Experience<span>.</span>
        </h2>
        {jobs.map(([place, date, title, description, id]) => (
          <article className="job" key={id}>
            <div>
              <h3>{place}</h3>
              <p>{date}</p>
            </div>
            <div>
              <h4>Research intern · {title}</h4>
              <p>{description}</p>
              <a
                className="textlink"
                href={"https://drive.google.com/file/d/" + id + "/view"}
              >
                View certificate <ArrowUpRight />
              </a>
            </div>
          </article>
        ))}
      </section>
      <section id="about" className="split">
        <div>
          <small>03 / Background</small>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I'm a final-year computer science student at NIT Mizoram. I enjoy
            working across the stack, from designing a database to building the
            interface people use to explore it.
          </p>
          <h3 id="education">Education</h3>
          <h4>NIT Mizoram · 2023 – Present</h4>
          <p>
            B.Tech in Computer Science and Engineering
            <br />
            CGPA 7.67/10 through semester seven
          </p>
          <h4>S.P. Jain School, Sasaram · 2020 – 2022</h4>
          <p>Senior secondary · Physics, chemistry and mathematics · 83%</p>
        </div>
        <div id="skills">
          <small>04 / Toolkit</small>
          <h2>
            Skills<span>.</span>
          </h2>
          {Object.entries(skills).map(([title, list]) => (
            <div key={title}>
              <h4>{title}</h4>
              <p>{list}</p>
            </div>
          ))}
        </div>
        <div id="achievements">
          <h3>Achievements</h3>
          <div className="three">
            <p>
              <b>Sci-Arena 2024</b>Led solution design and pitched at IISER
              Berhampur as one of six finalist teams.
            </p>
            <p>
              <b>Smart India Hackathon 2024</b>Coordinated prototyping and
              earned NIT Mizoram’s nomination in the institute round.
            </p>
            <p>
              <b>200+ problems solved</b>
              <a className="textlink" href={leetcode}>
                LeetCode profile <ArrowUpRight />
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export default function App() {
  if (location.pathname !== "/")
    return (
      <main className="wrap">
        <h2>Page not found</h2>
        <a className="btn" href="/">
          Back home
        </a>
      </main>
    );
  return (
    <>
      <a className="sr skip" href="#home">
        Skip to content
      </a>
      <Header />
      <main className="wrap">
        <Hero />
        <Projects />
        <Background />
        <Contact />
      </main>
      <footer className="wrap">
        © {new Date().getFullYear()} Aniket Kumar
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
    </>
  );
}
