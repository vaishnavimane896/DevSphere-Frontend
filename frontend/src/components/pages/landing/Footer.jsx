import { Link } from "react-router-dom";
import Logo from "../../app/Logo";
import { isEnabled } from "../../../config/features";

const COLUMNS = [
  { title: "Learn", links: [["Roadmaps", "/roadmaps"], ["Coding", "/coding"], ["Leaderboard", "/leaderboard"], ["Resources", "/resources", "resources"]] },
  { title: "Community", links: [["Discussions", "/discussions"], ["Questions", "/questions", "questions"], ["Mentorship", "/mentorship"], ["News", "/news"]] },
  { title: "Build", links: [["Explore projects", "/projects"], ["Teams", "/teams", "teams"]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/50 bg-surface-container-lowest">
      <div className="mx-auto flex max-w-[80rem] flex-col gap-10 px-5 py-14 sm:flex-row sm:justify-between lg:px-10">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm text-on-surface-variant">A community for developers to learn, build and grow together.</p>
        </div>
        <div className="grid grid-cols-3 gap-10">
          {COLUMNS.map((col) => {
            const links = col.links.filter(([, , feature]) => isEnabled(feature));
            return (
              <div key={col.title}>
                <h4 className="mb-4 text-xs font-bold uppercase tracking-widest text-on-surface">{col.title}</h4>
                <ul className="flex flex-col gap-2.5">
                  {links.map(([label, to]) => <li key={label}><Link to={to} className="text-sm text-on-surface-variant transition-colors hover:text-primary">{label}</Link></li>)}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
      <div className="border-t border-outline-variant/50 py-5 text-center text-xs text-outline">© {new Date().getFullYear()} Devsphere</div>
    </footer>
  );
}
