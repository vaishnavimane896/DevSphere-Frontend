import Navbar from "../../components/pages/landing/Navbar";
import Hero from "../../components/pages/landing/Hero";
import TechMarquee from "../../components/pages/landing/TechMarquee";
import LiveStats from "../../components/pages/landing/LiveStats";
import Features from "../../components/pages/landing/Features";
import Journey from "../../components/pages/landing/Journey";
import LiveRoadmaps from "../../components/pages/landing/LiveRoadmaps";
import LiveDiscussions from "../../components/pages/landing/LiveDiscussions";
import LiveProjects from "../../components/pages/landing/LiveProjects";
import FinalCTA from "../../components/pages/landing/FinalCTA";
import Footer from "../../components/pages/landing/Footer";

// Numbers and cards come from the live API; sections with no data hide themselves.
export default function Home() {
  return (
    <div className="min-h-screen w-full bg-canvas">
      <Navbar />
      <main className="w-full">
        <Hero />
        <TechMarquee />
        <LiveStats />
        <Features />
        <Journey />
        <LiveRoadmaps />
        <LiveDiscussions />
        <LiveProjects />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
