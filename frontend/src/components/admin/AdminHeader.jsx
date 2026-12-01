import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiChevronDown, FiGrid, FiLogOut, FiMenu, FiMoon, FiSearch, FiSettings, FiSun, FiUser } from "react-icons/fi";
import Avatar from "../ui/Avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Hint } from "../ui/tooltip";
import { useProfile, useSettings, resetUserData } from "../../lib/userStore";
import { api } from "../../lib/api";
import { ADMIN_ACCOUNT_NAV, ADMIN_NAV } from "./adminNav";

/** Jump-to-page search: filters the admin sections. Enter opens the first match. */
function AdminSearch() {
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const pages = useMemo(() => [...ADMIN_NAV, ...ADMIN_ACCOUNT_NAV.filter((i) => i.to.startsWith("/admin"))], []);
  const matches = pages.filter((p) => p.label.toLowerCase().includes(q.trim().toLowerCase()));

  useEffect(() => {
    const onDown = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  const go = (to) => { navigate(to); setQ(""); setOpen(false); };

  return (
    <div ref={rootRef} className="relative w-full max-w-[34rem]">
      <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-primary" />
      <input
        value={q} onChange={(e) => { setQ(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)}
        onKeyDown={(e) => { if (e.key === "Enter" && matches[0]) go(matches[0].to); if (e.key === "Escape") setOpen(false); }}
        placeholder="Jump to a section…" aria-label="Jump to an admin section"
        className="h-11 w-full rounded-full border border-outline-variant/70 bg-surface-container-lowest pl-11 pr-4 text-sm shadow-card outline-none transition-[border-color,box-shadow] placeholder:text-outline focus:border-primary-container focus:ring-4 focus:ring-primary-container/15"
      />
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.15 }} className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-outline-variant/60 bg-surface-container-lowest p-1.5 shadow-xl">
            {matches.length === 0 && <li className="px-3 py-3 text-sm text-on-surface-variant">No matching section.</li>}
            {matches.map((p) => (
              <li key={p.to}>
                <button type="button" onClick={() => go(p.to)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-on-surface-variant transition-colors hover:bg-primary-fixed hover:text-primary">
                  <p.icon className="h-4 w-4" /> {p.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AdminHeader({ onMenuClick }) {
  const navigate = useNavigate();
  const [profile] = useProfile();
  const [{ appearance }, updateSettings] = useSettings();
  const dark = appearance.theme === "dark";

  const toggleTheme = () => updateSettings((s) => ({ appearance: { ...s.appearance, theme: dark ? "light" : "dark" } }));
  const logout = async () => {
    try { if (localStorage.getItem("devsphere_token")) await api.post("/me/logout"); } catch { /* ignore network errors on logout */ }
    resetUserData();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 flex h-[4.5rem] items-center justify-between gap-4 bg-surface/80 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      <button type="button" onClick={onMenuClick} aria-label="Open menu" className="-ml-2 grid h-10 w-10 place-items-center rounded-xl text-on-surface-variant hover:bg-primary-fixed lg:hidden"><FiMenu className="h-5 w-5" /></button>
      <div className="hidden flex-1 justify-center md:flex"><AdminSearch /></div>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <Hint label={dark ? "Switch to light" : "Switch to dark"}>
          <button type="button" onClick={toggleTheme} aria-label="Toggle theme" className="grid h-11 w-11 place-items-center rounded-full border border-outline-variant/60 bg-surface-container-lowest text-on-surface-variant shadow-card transition-all hover:-translate-y-px hover:text-primary">
            <motion.span key={String(dark)} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} className="flex">{dark ? <FiSun className="h-[18px] w-[18px]" /> : <FiMoon className="h-[18px] w-[18px]" />}</motion.span>
          </button>
        </Hint>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button type="button" className="flex h-11 items-center gap-2 rounded-full pl-1 pr-3 transition-colors hover:bg-primary-fixed data-[state=open]:bg-primary-fixed">
              <Avatar name={profile.name || ""} src={profile.avatar} size="md" ring />
              <span className="hidden text-sm font-bold sm:block">Admin</span>
              <FiChevronDown className="hidden h-4 w-4 text-outline sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-64">
            <div className="px-3 pb-2 pt-1.5">
              <p className="text-sm font-bold">{profile.name}</p>
              <p className="text-xs text-outline">Administrator</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/profile"><FiUser className="h-4 w-4" />View profile</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/admin/settings"><FiSettings className="h-4 w-4" />Settings</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/dashboard"><FiGrid className="h-4 w-4" />Back to app</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem destructive onSelect={logout}><FiLogOut className="h-4 w-4" />Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
