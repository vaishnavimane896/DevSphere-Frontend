import { motion } from "framer-motion";
import { BookOpen, Code2, Hammer, Medal, Rocket, Target } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { RevealOnScroll } from "../../motion/Reveal";

const STEPS = [
  { icon: BookOpen, title: "Learn", text: "Pick a roadmap and work through it." },
  { icon: Code2, title: "Practice", text: "Solve problems on each topic." },
  { icon: Target, title: "Get unstuck", text: "Ask in discussions or book a mentor." },
  { icon: Hammer, title: "Build", text: "Turn what you learned into a project." },
  { icon: Medal, title: "Compete", text: "Climb the leaderboard." },
  { icon: Rocket, title: "Grow", text: "Share it and help the next learner." },
];

/** Six-step path with a line that draws itself as it scrolls into view. */
export default function Journey() {
  return (
    <section className="relative mx-auto max-w-[80rem] px-5 py-16 lg:px-10">
      <SectionHeading eyebrow="How it works" title="A clear path from curious to confident" description="Every step is one click away." />
      <div className="relative">
        <motion.div aria-hidden initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: "easeInOut" }} style={{ originX: 0 }} className="absolute left-[8%] right-[8%] top-7 hidden h-0.5 bg-gradient-to-r from-primary-container via-accent to-secondary-container lg:block" />
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
          {STEPS.map((s, i) => (
            <RevealOnScroll key={s.title} delay={i * 0.1} className="relative flex flex-col items-center text-center">
              <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-on-primary shadow-glow transition-transform hover:scale-110 hover:-rotate-6"><s.icon className="h-6 w-6" /></span>
              <span className="mt-4 text-[11px] font-bold tracking-widest text-primary">STEP {i + 1}</span>
              <h3 className="font-display text-base font-extrabold">{s.title}</h3>
              <p className="mt-1 max-w-[12rem] text-sm text-on-surface-variant">{s.text}</p>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
