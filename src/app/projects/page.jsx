import Link from "next/link";
import PageShell from "@/components/PageShell";
import { projects } from "@/data/profile";

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Projects",
  description: "Explore Caio Ligabo’s coursework, product ideas, and community initiatives.",
};

export default function Projects() {
  return (
    <PageShell active="Projects">
      <div className="max-w-2xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          Selected projects
        </p>
        <h1 className="page-heading">Ideas I’m turning into useful experiences.</h1>
        <p className="page-copy mt-6">
          A mix of coursework, products in development, and community initiatives. Each is an opportunity to practice a
          new skill, solve a problem, and learn by doing.
        </p>
      </div>
      <ul aria-label="Projects" className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id} className="flex flex-col rounded-2xl border border-zinc-200 p-7 dark:border-zinc-800">
            <div className="flex items-center justify-between gap-3">
              <span
                aria-hidden="true"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-50 text-sm font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300"
              >
                {project.initials}
              </span>
              <span className="text-right text-xs font-medium text-zinc-500 dark:text-zinc-400">{project.status}</span>
            </div>
            <h2 className="mt-6 text-lg font-bold text-zinc-800 dark:text-zinc-100">{project.name}</h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{project.description}</p>
            <ul aria-label={`${project.name} skills`} className="my-6 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300"
                >
                  {tag}
                </li>
              ))}
            </ul>
            {project.url.startsWith("/") ? (
              <Link
                href={project.url}
                className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                {project.linkLabel} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
              >
                {project.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
