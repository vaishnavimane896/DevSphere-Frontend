import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, ChevronDown, Flame, LayoutGrid, LogOut, Menu, Search, Settings, UserCircle } from "lucide-react";
import Avatar from "../ui/Avatar";
import HeaderSearch from "./HeaderSearch";
import { useProfile, resetUserData } from "../../lib/userStore";
import { useMyStats } from "../../lib/useMyStats";
import { api } from "../../lib/api";
import { cn } from "../../utils/cn";
import Logo from "./Logo";

const itemCls = "flex w-full items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-on-surface-variant hover:bg-primary-fixed hover:text-primary transition-colors";

/** Top bar of the signed-in shell: search, streak, notifications, account menu. */
export default function AppHeader({ onMenuClick }) {
  const navigate = useNavigate();
  const [profile] = useProfile();
  const stats = useMyStats();
  const isAdmin = String(profile.role || "").toLowerCase() === "admin";
  const menuRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => !menuRef.current?.contains(e.target) && setMenuOpen(false);
    const onKey = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [menuOpen]);

  const logout = async () => {
    try { if (localStorage.getItem("devsphere_token")) await api.post("/me/logout"); } catch { /* ignore network errors on logout */ }
    resetUserData();
    navigate("/login");
  };

  const streak = stats?.streak;

  return (
    <header className="sticky top-0 z-40 h-[4.5rem] flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 bg-surface/80 backdrop-blur-xl">
      <div className="flex items-center gap-3 lg:hidden">
        <button type="button" onClick={onMenuClick} aria-label="Open menu" className="w-10 h-10 grid place-items-center -ml-2 rounded-xl text-on-surface-variant hover:bg-primary-fixed">
          <Menu className="w-5 h-5" />
        </button>
        <Logo compact />
      </div>

      <div className="flex-1 hidden md:flex justify-center">
        <HeaderSearch className="w-full max-w-[38rem]" />
      </div>

      <div className="flex items-center gap-2 sm:gap-3 justify-end shrink-0 ml-auto md:ml-0">
        <button type="button" onClick={() => setMobileSearch(true)} aria-label="Search" className="md:hidden w-10 h-10 grid place-items-center rounded-xl text-on-surface-variant hover:bg-primary-fixed">
          <Search className="w-[18px] h-[18px]" />
        </button>

        {typeof streak === "number" && streak > 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="hidden sm:flex items-center gap-1.5 h-10 px-3.5 rounded-full bg-warning-container text-warning" title={`${streak} day streak`}>
            <Flame className="w-4 h-4" />
            <span className="text-xs font-bold tabular-nums">{streak} day streak</span>
          </motion.div>
        )}

        <Link to="/settings" aria-label="Notification settings" className="relative w-11 h-11 grid place-items-center rounded-full bg-surface-container-lowest border border-outline-variant/60 shadow-card text-on-surface-variant hover:text-primary hover:-translate-y-px transition-all">
          <Bell className="w-[18px] h-[18px]" />
        </Link>

        <div className="relative" ref={menuRef}>
          <button type="button" onClick={() => setMenuOpen((o) => !o)} aria-haspopup="menu" aria-expanded={menuOpen} className="flex items-center gap-1.5 pl-1 pr-2 h-11 rounded-full hover:bg-primary-fixed transition-colors">
            <Avatar name={profile.name || ""} src={profile.avatar} size="md" ring />
            <ChevronDown className={cn("w-4 h-4 text-outline hidden sm:block transition-transform", menuOpen && "rotate-180")} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <motion.div
                role="menu"
                initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-3 w-64 origin-top-right rounded-2xl bg-surface-container-lowest border border-outline-variant/60 shadow-xl p-2"
              >
                <div className="px-3 py-3 mb-1 border-b border-outline-variant/60">
                  <p className="text-sm font-bold text-on-surface">{profile.name}</p>
                  <p className="text-xs text-outline">@{profile.username || "member"}</p>
                  {profile.role && <span className="inline-flex mt-2 px-2.5 py-0.5 rounded-full bg-primary-fixed text-primary text-[10px] font-bold">{profile.role}</span>}
                </div>
                <Link role="menuitem" to="/profile" className={itemCls} onClick={() => setMenuOpen(false)}><UserCircle className="w-4 h-4" />View profile</Link>
                {isAdmin && <Link role="menuitem" to="/admin" className={cn(itemCls, "text-primary bg-primary-fixed")} onClick={() => setMenuOpen(false)}><LayoutGrid className="w-4 h-4" />Admin panel</Link>}
                <Link role="menuitem" to="/settings" className={itemCls} onClick={() => setMenuOpen(false)}><Settings className="w-4 h-4" />Settings</Link>
                <button role="menuitem" type="button" onClick={logout} className={`${itemCls} hover:!text-error hover:!bg-error-container`}><LogOut className="w-4 h-4" />Log out</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {mobileSearch && (
        <div className="md:hidden absolute inset-0 z-10 flex items-center gap-2 px-4 bg-surface">
          <HeaderSearch autoFocus onDone={() => setMobileSearch(false)} />
          <button type="button" onClick={() => setMobileSearch(false)} className="text-sm font-semibold text-on-surface-variant px-1">Cancel</button>
        </div>
      )}
    </header>
  );
}
