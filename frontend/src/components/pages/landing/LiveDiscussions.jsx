import { Link } from "react-router-dom";
import { MessageCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLanding } from "./useLanding";
import SpotlightCard from "../../ui/spotlight-card";
import Avatar from "../../ui/Avatar";
import { StaggerOnScroll, StaggerItem } from "../../motion/Reveal";
import { timeAgo } from "../../../utils/formatDate";

export default function LiveDiscussions() {
  const items = useLanding("/discussions?tab=latest&pageSize=3", (r) => r.discussions || []);
  if (!items?.length) return null;
  return (
    <section className="mx-auto max-w-[80rem] px-5 py-16 lg:px-10">
      <SectionHeading eyebrow="Community" title="Latest discussions" description="Ask questions, share answers and rate what helps." linkLabel="Join the conversation" linkHref="/discussions" />
      <StaggerOnScroll className="grid gap-5 md:grid-cols-3">
        {items.map((d) => {
          const name = typeof d.author === "object" ? d.author?.name : d.author;
          return (
            <StaggerItem key={d.id}>
              <SpotlightCard as={Link} to={`/discussions/${d.id}`} className="flex h-full flex-col p-5">
                <div className="flex items-center gap-2.5">
                  <Avatar name={name || "Developer"} src={d.author?.avatar} size="sm" />
                  <span className="truncate text-xs font-semibold">{name || "Developer"}</span>
                  <span className="ml-auto text-[11px] text-outline">{timeAgo(d.createdAt)}</span>
                </div>
                <h3 className="mt-4 line-clamp-2 font-display font-extrabold group-hover/spot:text-primary">{d.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-sm text-on-surface-variant">{d.body}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-semibold text-on-surface-variant"><MessageCircle className="h-3.5 w-3.5" />{d.answerCount} {d.answerCount === 1 ? "reply" : "replies"}</span>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </StaggerOnScroll>
    </section>
  );
}
