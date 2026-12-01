import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { X, Gift, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../utils/cn";
import { NAV_GROUPS, ACCOUNT_NAV } from "./navConfig";
import Logo from "./Logo";

function NavItem({ item, onNavigate, small = false }) {
  const Icon = item.icon;

  if (item.ready === false) {
    return (
      <div aria-disabled="true" title="Coming soon" className="flex items-center gap-3 h-11 px-3 rounded-xl text-sm text-outline/80 cursor-not-allowed select-none">
        <Icon className="w-[18px] h-[18px] shrink-0" strokeWidth={1.75} />
        <span className="flex-1">{item.label}</span>
        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-surface-container text-outline">Soon</span>
      </div>
    );
  }

  return (
    <NavLink
      to={item.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 text-sm transition-colors",
          small ? "h-10" : "h-11",
          isActive ? "text-primary font-bold" : "text-on-surface-variant font-medium hover:bg-primary-fixed/60 hover:text-on-surface"
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <>
              <motion.span layoutId="nav-active" className="absolute inset-0 rounded-xl bg-primary-fixed" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              <motion.span layoutId="nav-bar" className="absolute -left-4 top-2 bottom-2 w-1 rounded-r-full bg-primary-container" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
            </>
          )}
          <Icon className="relative w-[18px] h-[18px] shrink-0 transition-transform group-hover:scale-110" strokeWidth={isActive ? 2.2 : 1.8} />
          <span className="relative">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

function NavContent({ onNavigate }) {
  return (
    <div className="flex min-h-full flex-col">
      <nav className="flex flex-col gap-5 px-4 pt-2" aria-label="Main">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-0.5">
            <p className="px-3 pb-1.5 text-[11px] font-bold tracking-wide text-outline">{group.title}</p>
            {group.items.map((item) => <NavItem key={item.label} item={item} onNavigate={onNavigate} />)}
          </div>
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-0.5 pt-3 border-t border-outline-variant/60">
          {ACCOUNT_NAV.map((item) => <NavItem key={item.label} item={item} onNavigate={onNavigate} small />)}
        </div>
        <Link to="/coding" onClick={onNavigate} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-fixed to-surface-container p-4 border border-outline-variant/60">
          <p className="text-sm font-bold text-on-surface">Level up your skills</p>
          <p className="mt-1 text-xs leading-relaxed text-on-surface-variant max-w-[9.5rem]">Solve problems and climb the leaderboard.</p>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand px-3.5 py-1.5 text-xs font-bold text-on-primary shadow-glow">
            Start coding <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
          <Gift className="absolute -right-1 bottom-2 h-14 w-14 text-primary-container/80 rotate-12 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110" strokeWidth={1.4} />
        </Link>
      </div>
    </div>
  );
}

/** Desktop: fixed full-height rail with the logo. Mobile: slide-in drawer controlled by AppLayout. */
export default function AppSidebar({ open = false, onClose = () => {} }) {
  const { pathname } = useLocation();

  useEffect(() => { onClose(); }, [pathname, onClose]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto bg-surface-container-lowest/90 backdrop-blur border-r border-outline-variant/50 lg:flex">
        <div className="flex h-[4.5rem] shrink-0 items-center px-6"><Logo /></div>
        <NavContent />
      </aside>

      <AnimatePresence>
        {open && (
          <div className="lg:hidden fixed inset-0 z-[70]">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-inverse-surface/45 backdrop-blur-[2px]" onClick={onClose} />
            <motion.aside
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 38 }}
              className="absolute left-0 top-0 bottom-0 w-72 max-w-[85vw] flex flex-col bg-surface-container-lowest shadow-xl overflow-y-auto"
              aria-label="Navigation"
            >
              <div className="flex items-center justify-between h-[4.5rem] shrink-0 px-5">
                <Logo />
                <button type="button" onClick={onClose} aria-label="Close menu" className="p-2 -mr-2 rounded-xl text-on-surface-variant hover:bg-primary-fixed"><X className="w-5 h-5" /></button>
              </div>
              <NavContent onNavigate={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
