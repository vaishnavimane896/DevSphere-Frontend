import { GraduationCap, ArrowRight } from "lucide-react";
import CalloutBanner from "../../ui/callout-banner";
import { Button } from "../../ui/button";

export default function BecomeMentorCallout({ onApply }) {
  return (
    <CalloutBanner
      icon={GraduationCap}
      title="Give back. Been through it already? Mentor the next person through it."
      description="Set your own hours and price, even free. Share what you know and help fellow learners grow."
      action={<Button onClick={onApply}>Apply to mentor <ArrowRight className="h-4 w-4" /></Button>}
    />
  );
}
