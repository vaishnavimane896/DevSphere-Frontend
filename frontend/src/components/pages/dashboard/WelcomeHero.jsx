import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Code2 } from "lucide-react";
import { buttonVariants } from "../../ui/button";

const greeting = () => {
  const hour = new Date().getHours();
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
};

/** Greeting banner with the primary next action: resume the roadmap in progress, or pick one. */
export default function WelcomeHero({ name, learning }) {
  return (
    <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-2xl bg-hero p-7 text-white shadow-glow sm:p-9">
      <div aria-hidden className="absolute -right-10 -top-16 h-64 w-64 animate-float rounded-full bg-white/10 blur-2xl" />
      <div aria-hidden className="absolute bottom-[-4rem] right-1/4 h-48 w-48 animate-float-slow rounded-full bg-accent/30 blur-3xl" />
      <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{greeting()}, {name}</h1>
          <p className="mt-1.5 text-white/85">{learning ? `Pick up where you left off in ${learning.title}.` : "Start a roadmap or solve your first problem."}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link to={learning ? `/roadmaps/${learning.slug}` : "/roadmaps"} className={`${buttonVariants({ variant: "outline" })} group border-transparent !bg-white !text-primary hover:!bg-white/90`}>
            {learning ? "Resume learning" : "Browse roadmaps"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link to="/coding" className={`${buttonVariants({ variant: "ghost" })} !bg-white/15 !text-white ring-1 ring-white/25 hover:!bg-white/25`}><Code2 className="h-4 w-4" /> Solve a problem</Link>
        </div>
      </div>
    </motion.section>
  );
}
