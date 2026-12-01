import { Rocket } from "lucide-react";
import { Card } from "../../ui/card";
import { Progress } from "../../ui/progress";

/** "Keep going" card. The percentile is computed from the viewer's real rank and participant count. */
export default function StandingCard({ me, participants }) {
  if (!me || !participants) return null;
  const top = Math.max(1, Math.ceil((me.rank / participants) * 100));
  const ahead = Math.round(((participants - me.rank + 1) / participants) * 100);
  return (
    <Card className="flex items-center gap-4 bg-gradient-to-br from-primary-fixed to-surface-container-lowest p-5">
      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand text-on-primary shadow-glow animate-float"><Rocket className="h-6 w-6" /></span>
      <div className="min-w-0 flex-1">
        <p className="font-display font-extrabold">{me.rank === 1 ? "You're in first place" : "Keep going!"}</p>
        <p className="text-sm text-on-surface-variant">You're in the top {top}% of learners.</p>
        <Progress value={ahead} className="mt-2.5 h-1.5" />
      </div>
    </Card>
  );
}
