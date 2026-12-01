import { FiMonitor, FiMoon, FiSettings, FiSun, FiZap } from "react-icons/fi";
import { Card } from "../../components/ui/card";
import { Switch } from "../../components/ui/switch";
import { Label } from "../../components/ui/label";
import Toast from "../../components/ui/toast";
import { useSettings } from "../../lib/userStore";
import { cn } from "../../utils/cn";
import { PageHeader, useToast } from "../../components/admin/AdminUI";

const THEMES = [
  { id: "light", label: "Light", icon: FiSun },
  { id: "dark", label: "Dark", icon: FiMoon },
  { id: "system", label: "System", icon: FiMonitor },
];

// Only settings that actually do something live here. Platform content is managed on its own admin page.
export default function AdminSettingsPage() {
  const [{ appearance }, update] = useSettings();
  const [toast, notify] = useToast();
  const setTheme = (theme) => { update((s) => ({ appearance: { ...s.appearance, theme } })); notify(`Theme: ${theme}`); };
  const setReduceMotion = (reduceMotion) => { update((s) => ({ appearance: { ...s.appearance, reduceMotion } })); notify(reduceMotion ? "Animations reduced" : "Animations on"); };

  return (
    <div className="flex flex-col gap-6">
      <PageHeader icon={FiSettings} title="Settings" subtitle="Preferences for this admin panel." />
      <Card className="max-w-2xl p-6">
        <h2 className="font-display text-lg font-extrabold">Appearance</h2>
        <p className="mt-0.5 text-sm text-on-surface-variant">Choose how the panel looks.</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {THEMES.map(({ id, label, icon: Icon }) => {
            const active = appearance.theme === id;
            return (
              <button key={id} type="button" onClick={() => setTheme(id)} aria-pressed={active} className={cn("flex flex-col items-center gap-2 rounded-xl border-2 p-4 text-sm font-bold transition-all hover:-translate-y-0.5", active ? "border-primary-container bg-primary-fixed text-primary shadow-glow" : "border-outline-variant/60 text-on-surface-variant hover:border-primary-container/40")}>
                <Icon className="h-5 w-5" />{label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 rounded-xl bg-primary-fixed/50 p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-surface-container-lowest text-primary"><FiZap className="h-4 w-4" /></span>
            <div>
              <Label htmlFor="reduce-motion" className="text-sm">Reduce motion</Label>
              <p className="text-xs text-on-surface-variant">Turns off most animations and transitions.</p>
            </div>
          </div>
          <Switch id="reduce-motion" checked={Boolean(appearance.reduceMotion)} onCheckedChange={setReduceMotion} />
        </div>
      </Card>
      <Toast message={toast?.message} tone={toast?.tone} />
    </div>
  );
}
