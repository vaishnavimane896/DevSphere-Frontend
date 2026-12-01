import { useCallback, useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { MotionConfig, motion } from "framer-motion";
import { FiAlertTriangle } from "react-icons/fi";
import AdminHeader from "../components/admin/AdminHeader";
import AdminSidebar from "../components/admin/AdminSidebar";
import { Button } from "../components/ui/button";
import EmptyState from "../components/ui/empty-state";
import Skeleton from "../components/ui/skeleton";
import { TooltipProvider } from "../components/ui/tooltip";
import { useSettings } from "../lib/userStore";
import { useResolvedTheme } from "../lib/useTheme";
import { api } from "../lib/api";
import { isSignedIn } from "../lib/auth";

/**
 * Shell for every /admin/* page. Access is checked against the API (/admin/me):
 *  - not signed in        -> /login
 *  - signed in, not admin -> /dashboard
 *  - server unreachable   -> an error screen with Retry (it is NOT treated as "not an admin")
 */
export default function AdminLayout() {
  const [navOpen, setNavOpen] = useState(false);
  const closeNav = useCallback(() => setNavOpen(false), []);
  const [{ appearance }] = useSettings();
  const theme = useResolvedTheme();
  const { pathname } = useLocation();
  const signedIn = isSignedIn();
  const [access, setAccess] = useState(signedIn ? "checking" : "login"); // checking | allowed | denied | login | error
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!signedIn) return undefined;
    let cancelled = false;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAccess("checking");
    api.get("/admin/me")
      .then(() => !cancelled && setAccess("allowed"))
      .catch((err) => {
        if (cancelled) return;
        if (err?.status === 401) setAccess("login");
        else if (err?.status === 403) setAccess("denied");
        else setAccess("error");
      });
    return () => { cancelled = true; };
  }, [signedIn, attempt]);

  if (access === "login") return <Navigate to="/login" replace />;
  if (access === "denied") return <Navigate to="/dashboard" replace />;

  const frame = (children) => (
    <div data-theme={theme} className="min-h-screen bg-canvas text-on-surface">{children}</div>
  );

  if (access === "checking") {
    return frame(
      <div className="mx-auto max-w-5xl space-y-5 p-10" aria-busy="true" aria-label="Checking admin access">
        <Skeleton className="h-12 w-64" /><Skeleton className="h-40" /><Skeleton className="h-64" />
      </div>
    );
  }
  if (access === "error") {
    return frame(
      <div className="mx-auto mt-24 max-w-lg px-4">
        <EmptyState icon={FiAlertTriangle} title="Can't reach the server" description="The admin panel needs the backend. Make sure it's running, then try again." action={<Button onClick={() => setAttempt((n) => n + 1)}>Retry</Button>} />
      </div>
    );
  }

  return (
    <MotionConfig reducedMotion={appearance.reduceMotion ? "always" : "user"}>
      <TooltipProvider delayDuration={150}>
        <div data-theme={theme} data-reduce-motion={appearance.reduceMotion} className="min-h-screen bg-canvas text-on-surface">
          <AdminSidebar open={navOpen} onClose={closeNav} />
          <div className="lg:pl-64">
            <AdminHeader onMenuClick={() => setNavOpen(true)} />
            <main id="main" className="min-h-[calc(100vh-4.5rem)]">
              <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.22, ease: "easeOut" }} className="mx-auto w-full max-w-[1400px] px-4 pb-12 pt-2 sm:px-6 lg:px-8">
                <Outlet />
              </motion.div>
            </main>
          </div>
        </div>
      </TooltipProvider>
    </MotionConfig>
  );
}
