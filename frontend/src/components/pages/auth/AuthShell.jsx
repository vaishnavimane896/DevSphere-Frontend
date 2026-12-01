import { motion } from "framer-motion";
import { Code2, MessageCircle, Route, Trophy } from "lucide-react";
import Logo from "../../app/Logo";
import { useLanding } from "../landing/useLanding";
import { useCountUp } from "../../../lib/useCountUp";

const POINTS = [
  { icon: Route, text: "Follow guided roadmaps with a checklist for every topic" },
  { icon: Code2, text: "Solve coding problems and see your submissions graded" },
  { icon: MessageCircle, text: "Ask, answer and learn from mentors and peers" },
  { icon: Trophy, text: "Earn points and climb the leaderboard" },
];

function LiveCount({ value, label }) {
  const shown = useCountUp(value, 1.1);
  return <div><p className="font-display text-2xl font-extrabold tabular-nums">{shown}</p><p className="text-xs text-white/75">{label}</p></div>;
}

/** Two-column frame for Login and Register: brand panel (desktop) + form card. */
export default function AuthShell({ title, subtitle, children, footer }) {
  const stats = useLanding("/public/stats", (r) => r);

  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-hero p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="absolute -right-24 -top-24 h-96 w-96 animate-float rounded-full bg-white/10 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-10 h-96 w-96 animate-float-slow rounded-full bg-accent/40 blur-3xl" />
        <div className="relative [&_span]:!text-white"><Logo /></div>

        <div className="relative max-w-lg">
          <motion.h2 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="font-display text-4xl font-extrabold leading-tight tracking-tight xl:text-5xl">Learn, build and grow with other developers.</motion.h2>
          <ul className="mt-8 space-y-3.5">
            {POINTS.map((p, i) => (
              <motion.li key={p.text} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.1 }} className="flex items-center gap-3 text-[15px] text-white/90">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 ring-1 ring-white/20"><p.icon className="h-4 w-4" /></span>{p.text}
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="relative flex gap-10">
          {stats && stats.developers > 0 ? (
            <>
              <LiveCount value={stats.developers} label="Developers" />
              <LiveCount value={stats.problems} label="Coding problems" />
              <LiveCount value={stats.roadmaps} label="Roadmaps" />
            </>
          ) : <p className="text-sm text-white/75">Join the community.</p>}
        </div>
      </aside>

      <main className="flex flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mb-8 lg:hidden"><Logo /></div>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="mx-auto w-full max-w-md">
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-on-surface-variant">{subtitle}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-8 text-center text-sm text-on-surface-variant">{footer}</p>
        </motion.div>
      </main>
    </div>
  );
}
