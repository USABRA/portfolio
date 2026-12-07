import { profile } from "@/data/profile";

export default function ContactWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">Let’s build something useful.</h2>
      <p className="home-card-description">
        I enjoy learning with other people and turning ideas into practical projects. Explore my work and connect with
        me on GitHub.
      </p>
      <a
        href={profile.github}
        target="_blank"
        rel="noreferrer"
        className="mt-5 inline-flex rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-teal-800 dark:bg-teal-400 dark:text-zinc-950"
      >
        Visit my GitHub{" "}
        <span className="ml-2" aria-hidden="true">
          ↗
        </span>
      </a>
    </section>
  );
}
