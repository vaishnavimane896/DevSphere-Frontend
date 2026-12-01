import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiActivity, FiAlertCircle, FiArrowRight, FiAward, FiCalendar, FiCheckCircle, FiCode, FiFolder, FiMap, FiSend, FiUsers } from "react-icons/fi";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import Skeleton from "../../components/ui/skeleton";
import SpotlightCard from "../../components/ui/spotlight-card";
import IconTile from "../../components/ui/icon-tile";
import { Hint } from "../../components/ui/tooltip";
import { StatCard, StatGrid } from "../../components/admin/AdminUI";
import { Stagger, StaggerItem } from "../../components/motion/Reveal";
import { api } from "../../lib/api";
import { useProfile } from "../../lib/userStore";
import { isEnabled } from "../../config/features";

const ICONS = { users: FiUsers, learning: FiMap, coding: FiCode, submissions: FiSend, teams: FiUsers, projects: FiFolder };
const TONES = { users: "primary", learning: "sky", coding: "mint", submissions: "amber", teams: "primary", projects: "rose" };
const SHORTCUTS = [
  { to: "/admin/users", label: "Users", icon: FiUsers, tone: "primary" },
  { to: "/admin/roadmaps", label: "Roadmaps", icon: FiMap, tone: "sky" },
  { to: "/admin/coding", label: "Coding", icon: FiCode, tone: "mint" },
  { to: "/admin/library", label: "Explore projects", icon: FiFolder, tone: "rose" },
  { to: "/admin/events", label: "Events", icon: FiCalendar, tone: "amber" },
  { to: "/admin/mentorship", label: "Mentorship", icon: FiAward, tone: "primary" },
];

/** New accounts per month. Bars grow in; every number comes from the database. */
function Signups({ series }) {
  const max = Math.max(1, ...series.map((s) => s.value));
  return (
    <div className="flex h-48 items-end gap-3 sm:gap-5">
      {series.map((s, i) => (
        <Hint key={s.label} label={`${s.value} new ${s.value === 1 ? "account" : "accounts"} in ${s.label}`}>
          <div className="group flex h-full flex-1 cursor-default flex-col items-center justify-end gap-2">
            <span className="text-xs font-bold tabular-nums text-on-surface-variant transition-colors group-hover:text-primary">{s.value}</span>
            <motion.div initial={{ height: 0 }} animate={{ height: `${Math.max((s.value / max) * 100, 2)}%` }} transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-12 rounded-t-xl bg-gradient-to-t from-primary-container to-accent opacity-80 transition-opacity group-hover:opacity-100" />
            <span className="text-[11px] font-medium text-outline">{s.label}</span>
          </div>
        </Hint>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  const [profile] = useProfile();
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    api.get("/admin/dashboard").then((d) => { if (!cancelled) { setData(d); setError(false); } }).catch(() => { if (!cancelled) setError(true); });
    return () => { cancelled = true; };
  }, [attempt]);

  const todo = [
    data?.attention?.pendingLibrary > 0 && { label: `${data.attention.pendingLibrary} shared ${data.attention.pendingLibrary === 1 ? "project" : "projects"} waiting for review`, to: "/admin/library" },
    data && data.counts.events === 0 && { label: "No events yet. Add one so members see it on their dashboard.", to: "/admin/events" },
    data && data.counts.roadmaps === 0 && { label: "No roadmaps yet. Create the first learning path.", to: "/admin/roadmaps" },
  ].filter(Boolean);

  const first = profile.name?.split(" ")[0] || "Admin";
  const kpis = data?.kpis.filter((k) => isEnabled(k.id === "teams" ? "teams" : undefined)) ?? [];

  return (
    <div className="flex flex-col gap-6">
      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="relative overflow-hidden rounded-2xl bg-hero p-7 text-white shadow-glow sm:p-9">
        <div aria-hidden className="absolute -right-10 -top-16 h-64 w-64 animate-float rounded-full bg-white/10 blur-2xl" />
        <FiActivity aria-hidden className="absolute -bottom-6 right-8 hidden h-40 w-40 text-white/[0.08] sm:block" />
        <p className="text-xs font-bold uppercase tracking-widest text-white/70">Admin overview</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Welcome back, {first}</h1>
        <p className="mt-1.5 max-w-lg text-white/85">Live numbers from the platform. Everything here comes straight from the database.</p>
      </motion.section>

      {error && <EmptyState icon={FiAlertCircle} title="Couldn't load the overview" description="Check that the API is running, then try again." action={<Button variant="surface" onClick={() => { setError(false); setAttempt((n) => n + 1); }}>Retry</Button>} />}
      {!data && !error && <div className="space-y-4" aria-busy="true"><div className="grid grid-cols-2 gap-4 lg:grid-cols-3">{[0, 1, 2].map((n) => <Skeleton key={n} className="h-36" />)}</div><Skeleton className="h-64" /></div>}

      {data && (
        <>
          <StatGrid cols={kpis.length === 5 ? 5 : kpis.length % 3 === 0 ? 3 : 4}>
            {kpis.map((k, i) => <StatCard key={k.id} index={i} icon={ICONS[k.id] ?? FiActivity} tone={TONES[k.id]} label={k.label} value={k.value} />)}
          </StatGrid>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <Card className="p-6 lg:col-span-3">
              <h2 className="font-display text-lg font-extrabold">New accounts</h2>
              <p className="mb-6 text-sm text-on-surface-variant">Last 6 months</p>
              <Signups series={data.signups} />
            </Card>
            <Card className="p-6 lg:col-span-2">
              <h2 className="mb-4 flex items-center gap-2 font-display text-lg font-extrabold"><FiAlertCircle className="h-4 w-4 text-primary" /> Needs attention</h2>
              {todo.length === 0 ? (
                <div className="flex flex-col items-center gap-2 py-8 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-success-container text-success"><FiCheckCircle className="h-5 w-5" /></span>
                  <p className="text-sm text-on-surface-variant">Nothing is waiting for you.</p>
                </div>
              ) : (
                <Stagger className="space-y-2" stagger={0.07}>
                  {todo.map((item) => (
                    <StaggerItem key={item.label}>
                      <Link to={item.to} className="group flex items-center justify-between gap-3 rounded-xl border border-outline-variant/60 p-3.5 text-sm font-medium transition-all hover:border-primary-container/40 hover:bg-primary-fixed/50">
                        <span>{item.label}</span><FiArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                      </Link>
                    </StaggerItem>
                  ))}
                </Stagger>
              )}
            </Card>
          </div>

          <div>
            <h2 className="mb-3 font-display text-lg font-extrabold">Manage</h2>
            <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6" stagger={0.05}>
              {SHORTCUTS.map((s) => (
                <StaggerItem key={s.to}>
                  <SpotlightCard as={Link} to={s.to} className="flex flex-col items-start gap-3 p-4">
                    <IconTile icon={s.icon} tone={s.tone} size="sm" className="transition-transform group-hover/spot:-rotate-6 group-hover/spot:scale-110" />
                    <span className="text-sm font-bold">{s.label}</span>
                  </SpotlightCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </>
      )}
    </div>
  );
}
