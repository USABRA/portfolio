import PageShell from "@/components/PageShell";
import UsesSections from "@/components/Uses/UsesSections";

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "Uses",
  description: "The software and equipment Caio Ligabo uses for learning, design, and development.",
};

export default function Uses() {
  return (
    <PageShell active="Uses">
      <header className="mb-16 max-w-2xl">
        <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
          My everyday tools
        </p>
        <h1 className="page-heading">The tools behind my learning and projects.</h1>
        <p className="page-copy mt-6">
          My setup for studying software engineering, building web interfaces, and collaborating with classmates. These
          are the tools I’m using as I develop my skills.
        </p>
      </header>
      <UsesSections />
    </PageShell>
  );
}
