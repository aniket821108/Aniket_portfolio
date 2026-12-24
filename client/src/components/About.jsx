import { motion } from "framer-motion";
import {
  Code2,
  Brain,
  Cpu,
  GraduationCap,
  MapPin,
  ExternalLink,
} from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import SectionTitle from "./ui/SectionTitle";
import GlassCard from "./ui/GlassCard";
import portraitImg from "../assets/aniket-portrait.webp";

const TRAITS = [
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    desc: "Building scalable MERN and React Native applications with clean architecture, RESTful APIs, and intuitive user experiences.",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    desc: "Designing NLP/LLM benchmarks, vision segmentation models, and predictive maintenance pipelines for real-world impact.",
  },
  {
    icon: Cpu,
    title: "Systems Integration",
    desc: "Bridging ML microservices and AI workflows with production web and desktop infrastructure to ship end-to-end products.",
  },
];

export default function About() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="about" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={1} label="About" inView={inView} />

        <div className="grid md:grid-cols-2 gap-14 lg:gap-16 items-start">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.75,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <p className="font-body text-text-secondary text-lg leading-relaxed mb-6">
              I'm{" "}
              <span className="text-text-primary font-semibold">
                Aniket Kumar
              </span>
              , a software developer at the intersection of Full-Stack Web
              Engineering and Machine Learning. I have a deep passion for
              building systems that are not just functional, but genuinely
              intelligent.
            </p>
            <p className="font-body text-text-secondary text-lg leading-relaxed mb-6">
              During my research internships at{" "}
              <span className="text-accent-light font-medium">IIT Patna</span>{" "}
              and{" "}
              <span className="text-cyan-accent font-medium">IIT Guwahati</span>
              , I developed advanced NLP benchmarks for legal event extraction
              using LLMs and architected predictive maintenance pipelines
              analyzing industrial time-series vibration signals.
            </p>
            <p className="font-body text-text-secondary text-lg leading-relaxed mb-10">
              On the engineering side, I build production full-stack MERN,
              cross-platform mobile, and deep learning applications — from
              geospatial segmentation to deploying ML microservices into
              scalable dashboards.
            </p>

            {/* Stat row */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: "2+", label: "Years Coding" },
                { value: "6", label: "Featured Projects" },
                {
                  value: "200+",
                  label: "LeetCode Solved",
                  href: "https://leetcode.com/u/aniket821108/",
                },
                { value: "2", label: "IIT Internships" },
              ].map(({ value, label, href }) => (
                <div key={label}>
                  {href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <p className="font-display font-bold text-3xl gradient-text">
                        {value}
                      </p>
                      <p className="font-body text-text-muted group-hover:text-accent-light text-sm mt-0.5 inline-flex items-center gap-1 transition-colors">
                        {label}
                        <ExternalLink size={11} />
                      </p>
                    </a>
                  ) : (
                    <>
                      <p className="font-display font-bold text-3xl gradient-text">
                        {value}
                      </p>
                      <p className="font-body text-text-muted text-sm mt-0.5">
                        {label}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Portrait + Trait cards */}
          <div className="flex flex-col gap-4">
            {/* Personal Portrait Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <GlassCard className="p-5 flex flex-col sm:flex-row items-center gap-5 group relative overflow-hidden">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-accent/10 via-transparent to-cyan-accent/10 pointer-events-none" />

                <div className="relative w-36 h-44 sm:w-36 sm:h-44 rounded-xl overflow-hidden flex-shrink-0 border border-white/10 bg-surface-1 shadow-[0_12px_30px_rgba(0,0,0,0.45)]">
                  <img
                    src={portraitImg}
                    alt="Aniket Kumar — Full-Stack Developer & ML Engineer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
                </div>

                <div className="relative flex-1 min-w-0 text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[10px] mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Available for Opportunities
                  </div>
                  <h3 className="font-display text-xl font-bold text-text-primary">
                    Aniket Kumar
                  </h3>
                  <p className="font-body text-sm text-accent-light font-medium mt-0.5 mb-3">
                    Full-Stack &amp; ML Engineer
                  </p>
                  <div className="flex flex-col gap-1.5 text-xs font-mono text-text-muted">
                    <span className="inline-flex items-center justify-center sm:justify-start gap-1.5">
                      <GraduationCap
                        size={13}
                        className="text-cyan-accent flex-shrink-0"
                      />
                      B.Tech CSE · NIT Mizoram
                    </span>
                    <span className="inline-flex items-center justify-center sm:justify-start gap-1.5">
                      <MapPin
                        size={13}
                        className="text-accent-light flex-shrink-0"
                      />
                      IIT Patna &amp; IIT Guwahati Alum Intern
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {TRAITS.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: 0.25 + i * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <GlassCard className="p-5 flex gap-4 group">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                    <Icon size={18} className="text-accent-light" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-text-primary mb-1">
                      {title}
                    </h3>
                    <p className="font-body text-text-secondary text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
