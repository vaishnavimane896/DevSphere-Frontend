import { Clock, Flame, CheckCircle2, HelpCircle, Star } from "lucide-react";

/** Display name for a discussion/reply author (the API sends an object, older rows a string). */
export const authorName = (author) => (typeof author === "object" ? author?.name || "Developer" : author || "Developer");

/** Feed sort tabs; `id` is what the API's `tab` query expects. */
export const TABS = [
  { id: "latest", label: "Latest", icon: Clock },
  { id: "top", label: "Top rated", icon: Star },
  { id: "active", label: "Active", icon: Flame },
  { id: "unanswered", label: "Unanswered", icon: HelpCircle },
  { id: "solved", label: "Solved", icon: CheckCircle2 },
];
