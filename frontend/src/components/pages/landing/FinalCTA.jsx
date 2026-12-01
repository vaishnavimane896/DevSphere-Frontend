import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "../../ui/button";
import { RevealOnScroll } from "../../motion/Reveal";
import { isSignedIn } from "../../../lib/auth";

export default function FinalCTA() {
  const signedIn = isSignedIn();
  return (
    <RevealOnScroll className="mx-auto max-w-[72rem] px-5 py-16 lg:px-10">
      <div className="relative overflow-hidden rounded-3xl bg-hero px-6 py-16 text-center text-white shadow-glow sm:py-20">
        <div aria-hidden className="absolute -left-16 -top-16 h-64 w-64 animate-float rounded-full bg-white/15 blur-2xl" />
        <div aria-hidden className="absolute -bottom-20 -right-10 h-72 w-72 animate-float-slow rounded-full bg-accent/40 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">Ready to start your developer journey?</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/85">Follow a roadmap, solve problems, share projects and learn from mentors, all in one place.</p>
          <Link to={signedIn ? "/dashboard" : "/register"} className={`${buttonVariants({ variant: "outline", size: "lg" })} group mt-8 border-transparent !bg-white !text-primary hover:!bg-white/90`}>
            {signedIn ? "Go to dashboard" : "Create your free account"} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </RevealOnScroll>
  );
}
