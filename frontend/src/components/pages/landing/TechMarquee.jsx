import { SiDocker, SiJavascript, SiKubernetes, SiMongodb, SiNodedotjs, SiPostgresql, SiPython, SiReact, SiSpringboot, SiTypescript, SiGit, SiTailwindcss } from "react-icons/si";
import { FaJava } from "react-icons/fa";

const TECH = [
  [SiReact, "React"], [FaJava, "Java"], [SiSpringboot, "Spring Boot"], [SiPython, "Python"], [SiNodedotjs, "Node.js"], [SiTypescript, "TypeScript"],
  [SiJavascript, "JavaScript"], [SiDocker, "Docker"], [SiKubernetes, "Kubernetes"], [SiMongodb, "MongoDB"], [SiPostgresql, "PostgreSQL"], [SiGit, "Git"], [SiTailwindcss, "Tailwind"],
];

/** Infinite, pausable ticker of the technologies the roadmaps cover. */
export default function TechMarquee() {
  const row = [...TECH, ...TECH];
  return (
    <section aria-label="Technologies covered" className="border-y border-outline-variant/50 bg-surface-container-lowest/60 py-7">
      <p className="mb-5 text-center text-xs font-bold uppercase tracking-[0.2em] text-outline">Learn the stack that ships</p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-[marquee_38s_linear_infinite] gap-12 pr-12 group-hover:[animation-play-state:paused]">
          {row.map(([Icon, name], i) => (
            <span key={`${name}-${i}`} className="flex items-center gap-2.5 text-on-surface-variant transition-colors hover:text-primary">
              <Icon className="h-6 w-6" /><span className="text-sm font-semibold">{name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
