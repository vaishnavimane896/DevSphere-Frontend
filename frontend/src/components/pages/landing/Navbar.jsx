import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "../../app/Logo";
import { buttonVariants } from "../../ui/button";
import { isSignedIn } from "../../../lib/auth";
import { cn } from "../../../utils/cn";

const LINKS = [
  { label: "Roadmaps", href: "/roadmaps" },
  { label: "Discussions", href: "/discussions" },
  { label: "Mentorship", href: "/mentorship" },
  { label: "Projects", href: "/projects" },
  { label: "Leaderboard", href: "/leaderboard" },
];

/** Fixed glass navbar. Gets a border and shadow once the page scrolls. */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const signedIn = isSignedIn();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "bg-surface/80 shadow-sm backdrop-blur-xl border-b border-outline-variant/50" : "bg-transparent")}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-[80rem] items-center justify-between gap-4 px-5 lg:px-10">
        <div className="flex items-center gap-10">
          <Logo />
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink key={l.label} to={l.href} className={({ isActive }) => cn("rounded-full px-4 py-2 text-sm font-semibold transition-colors", isActive ? "bg-primary-fixed text-primary" : "text-on-surface-variant hover:bg-primary-fixed/70 hover:text-primary")}>{l.label}</NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {signedIn ? (
            <Link to="/dashboard" className={buttonVariants()}>Open dashboard</Link>
          ) : (
            <>
              <Link to="/login" className={buttonVariants({ variant: "ghost" })}>Log in</Link>
              <Link to="/register" className={buttonVariants()}>Get started</Link>
            </>
          )}
        </div>

        <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-xl bg-surface-container-lowest text-on-surface shadow-card lg:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-outline-variant/50 bg-surface/95 backdrop-blur-xl lg:hidden">
            <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
              {LINKS.map((l) => <Link key={l.label} to={l.href} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm font-semibold text-on-surface-variant hover:bg-primary-fixed hover:text-primary">{l.label}</Link>)}
              <div className="mt-2 grid grid-cols-2 gap-2">
                {signedIn ? <Link to="/dashboard" className={cn(buttonVariants(), "col-span-2")}>Open dashboard</Link> : (
                  <>
                    <Link to="/login" className={buttonVariants({ variant: "surface" })}>Log in</Link>
                    <Link to="/register" className={buttonVariants()}>Get started</Link>
                  </>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
