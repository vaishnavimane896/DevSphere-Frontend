import { Users, CalendarClock, Star, Clock } from "lucide-react";
import StatCard from "../../ui/stat-card";

const ICONS = { users: Users, calendar: CalendarClock, star: Star, clock: Clock };
const TONES = ["primary", "sky", "amber", "mint"];

/** Headline numbers from GET /mentors/stats ([{ label, value, icon }]). */
export default function MentorshipStats({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat, i) => (
        <StatCard key={stat.label} index={i} icon={ICONS[stat.icon] ?? Users} tone={TONES[i % TONES.length]} label={stat.label} value={stat.value} />
      ))}
    </div>
  );
}
