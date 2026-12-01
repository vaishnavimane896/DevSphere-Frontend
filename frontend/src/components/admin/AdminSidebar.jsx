import { useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowLeft, FiX } from "react-icons/fi";
import { cn } from "../../utils/cn";
import Logo from "../app/Logo";
import { ADMIN_ACCOUNT_NAV, ADMIN_NAV_GROUPS } from "./adminNav";

function Item({ item, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) => cn("group relative flex h-10 items-center gap-3 rounded-xl px-3 text-sm transition-colors", isActive ? "font-bold text-primary" : "font-medium text-on-surface-variant hover:bg-primary-fixed/60 hover:text-on-surface")}
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <>
              <motion.span layoutId="admin-nav-active" className="absolute inset-0 rounded-xl bg-primary-fixed" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
              <motion.span layoutId="admin-nav-bar" className="absolute -left-4 bottom-2 top-2 w-1 rounded-r-full bg-primary-container" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
            </>
          )}
          <Icon className="relative h-[18px] w-[18px] shrink-0 transition-transform group-hover:scale-110" />
          <span className="relative">{item.label}</span>
        </>
      )}
    </NavLink>
  );
}

function Content({ onNavigate }) {
  return (
    <div className="flex min-h-full flex-col">
      <nav className="flex flex-col gap-5 px-4 pt-2" aria-label="Admin">
        {ADMIN_NAV_GROUPS.map((group) => (
          <div key={group.title} className="flex flex-col gap-0.5">
            <p className="px-3 pb-1.5 text-[11px] font-bold tracking-wide text-outline">{group.title}</p>
            {group.items.map((i) => <Item key={i.label} item={i} onNavigate={onNavigate} />)}
          </div>
        ))}
      </nav>
      <div className="mt-auto flex flex-col gap-3 p-4">
        <div className="flex flex-col gap-0.5 border-t border-outline-variant/60 pt-3">
          {ADMIN_ACCOUNT_NAV.map((i) => <Item key={i.label} item={i} onNavigate={onNavigate} />)}
        </div>
        <Link to="/dashboard" onClick={onNavigate} className="group flex items-center justify-center gap-2 rounded-xl bg-primary-fixed px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary-container/15">
          <FiArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Back to app
        </Link>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2">
      <Logo />
      <span className="rounded-md bg-critical-container px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-critical">Admin</span>
    </div>
  );
}

export default function AdminSidebar({ open = false, onClose = () => {} }) {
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
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col overflow-y-auto border-r border-outline-variant/50 bg-surface-container-lowest/90 backdrop-blur lg:flex">
        <div className="flex h-[4.5rem] shrink-0 items-center px-5"><Brand /></div>
        <Content />
      </aside>
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-inverse-surface/45 backdrop-blur-[2px]" onClick={onClose} />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 380, damping: 38 }} className="absolute bottom-0 left-0 top-0 flex w-72 max-w-[85vw] flex-col overflow-y-auto bg-surface-container-lowest shadow-xl">
              <div className="flex h-[4.5rem] shrink-0 items-center justify-between px-5">
                <Brand />
                <button type="button" onClick={onClose} aria-label="Close menu" className="-mr-2 rounded-xl p-2 text-on-surface-variant hover:bg-primary-fixed"><FiX className="h-5 w-5" /></button>
              </div>
              <Content onNavigate={onClose} />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
