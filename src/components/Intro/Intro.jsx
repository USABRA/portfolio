import Link from "next/link";
import { profile } from "@/data/profile";

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      <div
        className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-600 text-xl font-bold text-white"
        aria-hidden="true"
      >
        CL
      </div>
      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
        Caio Ligabo · Utah
      </p>
      <h1 id="intro-title">{profile.headline}</h1>
      <p className="home-bio">{profile.bio}</p>
      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-teal-700 dark:text-teal-400">
        <Link href="/projects/">
          Explore my projects <span aria-hidden="true">→</span>
        </Link>
        <a href={profile.github} target="_blank" rel="noreferrer">
          GitHub <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
