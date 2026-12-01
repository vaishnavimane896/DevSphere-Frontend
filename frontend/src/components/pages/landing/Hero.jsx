import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Code2, Flame, Play, Sparkles, Trophy } from "lucide-react";
import { buttonVariants } from "../../ui/button";
import { isSignedIn } from "../../../lib/auth";
import { useLanding } from "./useLanding";
import { Stagger, StaggerItem } from "../../motion/Reveal";

const CODE = [
  ["const", " path = ", "learn", "();"],
  ["await", " practice(", "problems", ");"],
  ["share", "(project)", "", ";"],
  ["rank", ".climb()", "", ";"],
];

/** Decorative editor window: pure UI, no data. Floating chips beside it show live numbers when available. */
function ProductPreview({ stats }) {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-primary-container/25 via-accent/20 to-secondary-container/30 blur-2xl" />
      <motion.div initial={{ opacity: 0, y: 30, rotate: 2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }} className="relative animate-float overflow-hidden rounded-2xl border border-white/60 bg-inverse-surface shadow-xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 font-code text-xs text-white/50">devsphere.js</span>
        </div>
        <pre className="px-5 py-6 font-code text-[13px] leading-7 text-white/90">
          {CODE.map(([a, b, c, d], i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.25 }}>
              <span className="mr-4 select-none text-white/25">{i + 1}</span>
              <span className="text-[#c4b5fd]">{a}</span><span>{b}</span><span className="text-[#7dd3fc]">{c}</span><span>{d}</span>
            </motion.div>
          ))}
          <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1.1 }} className="ml-8 inline-block h-4 w-2 translate-y-0.5 bg-[#c4b5fd]" />
        </pre>
      </motion.div>

      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, type: "spring" }} className="absolute -left-4 -top-5 hidden animate-float-slow items-center gap-2.5 rounded-2xl bg-surface-container-lowest px-4 py-3 shadow-lg sm:flex sm:-left-10">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-fixed text-primary"><Code2 className="h-4 w-4" /></span>
        <div><p className="font-display text-lg font-extrabold leading-none">{stats ? stats.problems : "·"}</p><p className="text-[11px] text-on-surface-variant">Coding problems</p></div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.3, type: "spring" }} className="absolute -right-3 bottom-10 hidden animate-float items-center gap-2.5 rounded-2xl bg-surface-container-lowest px-4 py-3 shadow-lg sm:flex sm:-right-8">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-warning-container text-warning"><Trophy className="h-4 w-4" /></span>
        <div><p className="font-display text-lg font-extrabold leading-none">{stats ? stats.developers : "·"}</p><p className="text-[11px] text-on-surface-variant">Developers competing</p></div>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const signedIn = isSignedIn();
  const stats = useLanding("/public/stats", (r) => r);

  return (
    <section className="relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-gradient-to-b from-primary-container/20 to-transparent blur-3xl" />
        <div className="absolute right-[-10rem] top-40 h-96 w-96 animate-float-slow rounded-full bg-accent/15 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(var(--color-outline-variant)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid max-w-[80rem] items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:px-10">
        <Stagger className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <StaggerItem>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-container/20 bg-surface-container-lowest px-4 py-1.5 text-xs font-bold text-primary shadow-card">
              <Sparkles className="h-3.5 w-3.5" /> Learn · Practice · Build · Grow
            </span>
          </StaggerItem>
          <StaggerItem>
            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.2rem]">
              The community for developers who{" "}
              <span className="bg-gradient-to-r from-primary-container via-accent to-secondary bg-clip-text text-transparent">build tomorrow</span>
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg">
              Follow guided roadmaps, solve real coding problems, ask and answer in discussions, learn from mentors and share what you build, all in one place.
            </p>
          </StaggerItem>
          <StaggerItem className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link to={signedIn ? "/dashboard" : "/register"} className={`${buttonVariants({ size: "lg" })} group`}>
              {signedIn ? "Open your dashboard" : "Get started, it's free"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a href="#roadmaps" className={buttonVariants({ variant: "surface", size: "lg" })}><Play className="h-4 w-4 text-primary" /> Explore roadmaps</a>
          </StaggerItem>
          {stats && stats.developers > 0 && (
            <StaggerItem className="mt-8 flex items-center gap-2 text-sm text-on-surface-variant">
              <Flame className="h-4 w-4 text-warning" /> <span><strong className="text-on-surface">{stats.developers}</strong> developers are already learning here</span>
            </StaggerItem>
          )}
        </Stagger>

        <ProductPreview stats={stats} />
      </div>
    </section>
  );
}
