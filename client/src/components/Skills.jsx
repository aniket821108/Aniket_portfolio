import { motion } from "framer-motion";
import { Database, MonitorSmartphone, Rocket, Webhook } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import SectionTitle from "./ui/SectionTitle";

/* ─── skill data with devicon classes & lucide fallbacks ─── */
const SKILL_GROUPS = [
  {
    label: "Languages",
    color: "from-violet-500 to-purple-500",
    borderHover: "hover:border-violet-500/30",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "C++", icon: "devicon-cplusplus-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
    ],
  },
  {
    label: "Web & Backend",
    color: "from-accent to-blue-500",
    borderHover: "hover:border-accent/30",
    items: [
      { name: "React", icon: "devicon-react-original colored" },
      {
        name: "React Native Web",
        lucideIcon: MonitorSmartphone,
        iconColor: "text-sky-400",
      },
      { name: "Node.js", icon: "devicon-nodejs-plain colored" },
      { name: "Express", icon: "devicon-express-original" },
      { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
      { name: "Tailwind", icon: "devicon-tailwindcss-original colored" },
      { name: "Django", icon: "devicon-django-plain" },
      {
        name: "REST APIs",
        lucideIcon: Webhook,
        iconColor: "text-accent-light",
      },
    ],
  },
  {
    label: "Mobile & Cross-Platform",
    color: "from-sky-500 to-cyan-accent",
    borderHover: "hover:border-sky-500/30",
    fullWidth: true,
    items: [
      { name: "React Native", icon: "devicon-reactnative-original colored" },
      { name: "Expo", icon: "devicon-expo-original" },
      {
        name: "React Navigation",
        icon: "devicon-reactnavigation-original colored",
      },
      { name: "AsyncStorage", lucideIcon: Database, iconColor: "text-sky-400" },
      { name: "EAS Build", lucideIcon: Rocket, iconColor: "text-cyan-accent" },
    ],
  },
  {
    label: "Machine Learning",
    color: "from-cyan-accent to-teal-500",
    borderHover: "hover:border-cyan-accent/30",
    items: [
      { name: "Scikit-Learn", icon: "devicon-scikitlearn-plain colored" },
      { name: "Pandas", icon: "devicon-pandas-plain colored" },
      { name: "NumPy", icon: "devicon-numpy-plain colored" },
      { name: "Flask", icon: "devicon-flask-original" },
      { name: "Matplotlib", icon: "devicon-matplotlib-plain colored" },
    ],
  },
  {
    label: "Tools & DevOps",
    color: "from-orange-500 to-amber-500",
    borderHover: "hover:border-orange-500/30",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Linux", icon: "devicon-linux-plain" },
      { name: "VS Code", icon: "devicon-vscode-plain colored" },
      { name: "Postman", icon: "devicon-postman-plain colored" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
      { name: "ESLint", icon: "devicon-eslint-plain colored" },
      { name: "Vercel", icon: "devicon-vercel-original" },
    ],
  },
];

function SkillCard({
  name,
  icon,
  lucideIcon: LucideIcon,
  iconColor = "text-accent-light",
  inView,
  delay,
  borderHover,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={`glass rounded-xl p-4 flex flex-col items-center justify-center gap-3 group cursor-default ${borderHover} transition-all duration-300 hover:bg-surface-2/50`}
      whileHover={{
        y: -4,
        transition: { type: "spring", stiffness: 300, damping: 20 },
      }}
    >
      {LucideIcon ? (
        <LucideIcon
          size={30}
          strokeWidth={1.75}
          className={`${iconColor} transition-transform duration-300 group-hover:scale-110`}
        />
      ) : (
        <i
          className={`${icon} text-3xl transition-transform duration-300 group-hover:scale-110`}
          style={{
            filter: icon.includes("colored")
              ? "none"
              : "brightness(0.7) invert(0.8)",
          }}
        />
      )}
      <span className="font-mono text-xs text-center text-text-secondary group-hover:text-text-primary transition-colors leading-snug">
        {name}
      </span>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, inView } = useScrollAnimation();

  return (
    <section id="skills" ref={ref} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle index={2} label="Skills" inView={inView} />

        <div className="grid md:grid-cols-2 gap-8">
          {SKILL_GROUPS.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: gi * 0.12,
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`glass rounded-2xl p-6 sm:p-7 ${group.fullWidth ? "md:col-span-2" : ""}`}
            >
              {/* Category header */}
              <h3 className="font-display font-semibold text-text-primary mb-5 flex items-center gap-2.5">
                <span
                  className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${group.color} flex-shrink-0`}
                />
                {group.label}
              </h3>

              {/* Skills grid */}
              <div
                className={`grid gap-3 ${
                  group.fullWidth
                    ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
                    : "grid-cols-2 sm:grid-cols-3"
                }`}
              >
                {group.items.map((skill, si) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    icon={skill.icon}
                    lucideIcon={skill.lucideIcon}
                    iconColor={skill.iconColor}
                    inView={inView}
                    delay={gi * 0.08 + si * 0.05}
                    borderHover={group.borderHover}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
