// Hero — headline, subcopy, primary CTA, and the feature-card strip.

import { Link } from "react-router-dom";
import {
  HiArrowRight,
  HiOutlineClipboardDocumentCheck,
  HiOutlinePresentationChartLine,
  HiOutlineViewColumns,
} from "react-icons/hi2";
import FeatureCard from "./FeatureCard";

const FEATURES = [
  {
    icon: HiOutlineViewColumns,
    title: "Kanban pipeline",
    description: "Drag applications from Applied to Offer.",
  },
  {
    icon: HiOutlineClipboardDocumentCheck,
    title: "List view",
    description: "Sort and filter every application at a glance.",
  },
  {
    icon: HiOutlinePresentationChartLine,
    title: "Status tracking",
    description: "Always know where each job stands.",
  },
];

function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24 pt-20 text-center lg:px-8 lg:pt-28">
      <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight text-[#1f2328] sm:text-6xl lg:text-7xl dark:text-[#e6edf3]">
        The command center for your next career move.
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#656d76] dark:text-[#8b949e]">
        Save every job you apply to, drag applications through your pipeline, and never
        lose track of an interview again.
      </p>

      <div className="mt-10 flex items-center justify-center">
        <Link
          to="/register"
          className="group inline-flex items-center gap-2 rounded-lg bg-[#1f2328] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#1f2328]/10 transition hover:bg-[#1f2328]/90 dark:bg-[#e6edf3] dark:text-[#0d1117] dark:shadow-black/30 dark:hover:bg-[#e6edf3]/90"
        >
          Start tracking free
          <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mx-auto mt-20 grid max-w-4xl gap-5 sm:grid-cols-3">
        {FEATURES.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}

export default Hero;
