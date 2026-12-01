import { Rocket, Route } from "lucide-react";
import { Button } from "../../components/ui/button";
import EmptyState from "../../components/ui/empty-state";
import PageHero from "../../components/ui/page-hero";
import { SkeletonGrid } from "../../components/ui/skeleton";
import { RoadmapIllustration } from "../../components/illustrations";
import RoadmapCard from "../../components/pages/roadmap/RoadmapCard";
import { useApi } from "../../lib/useApi";
import { resolveIcon } from "./icons";

const pickRoadmaps = (data) => (data?.roadmaps || []).map((r) => ({ ...r, icon: resolveIcon(r.iconName) }));

export default function RoadmapsList() {
  const { data: roadmaps, status, reload } = useApi("/roadmaps", pickRoadmaps);

  return (
    <div className="flex flex-col gap-6">
      <PageHero
        icon={Rocket}
        label="Learn · Practice · Grow"
        title="Roadmaps"
        description="Pick a path and work through it one step at a time."
        illustration={<RoadmapIllustration />}
      />

      {status === "loading" ? (
        <SkeletonGrid count={6} className="h-64" columns="md:grid-cols-2 xl:grid-cols-3" />
      ) : status === "error" ? (
        <EmptyState icon={Route} title="Couldn't load roadmaps" description="Check your connection and try again." action={<Button variant="surface" onClick={reload}>Retry</Button>} />
      ) : !roadmaps?.length ? (
        <EmptyState icon={Route} title="No roadmaps yet" description="An admin can add the first one from the admin panel." />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {roadmaps.map((roadmap, i) => <RoadmapCard key={roadmap.slug} roadmap={roadmap} index={i} />)}
        </div>
      )}
    </div>
  );
}
