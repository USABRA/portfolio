import PageShell from "@/components/PageShell";
import AboutContactLinks from "@/components/About/AboutContactLinks";

// eslint-disable-next-line react-refresh/only-export-components
export const metadata = {
  title: "About",
  description: "Get to know Caio Ligabo, a software engineering student and founder of the Ensign Innovation Club.",
};

const paragraphs = [
  "I’m Caio Ligabo, a Brazilian software engineering student at Ensign College in Salt Lake City, Utah. I’m interested in the point where technology, business, and people meet: understanding a problem and building something useful around it.",
  "In CS 220, I’m developing my skills in HTML, CSS, JavaScript, React, and Next.js. Working on a shared portfolio template has also given me practice with Git, pull requests, responsive layouts, and reusable components.",
  "Beyond the classroom, I’m developing Lumina Connection, a product focused on helping field professionals turn meetings into clear next steps. It gives me a chance to think about the full experience, from the problem a user faces to the workflow that could help them.",
  "I also founded the Ensign Innovation Club to bring students from different majors together. I believe good ideas become stronger when people contribute different skills, ask questions, and build together.",
  "Portuguese is my native language, I speak English fluently and conversational Spanish, and I’m learning Italian. I enjoy working across cultures and learning from people whose experiences are different from mine.",
];

export default function About() {
  return (
    <PageShell active="About">
      <div className="grid items-start gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <section>
          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-teal-700 dark:text-teal-400">
            About me
          </p>
          <h1 className="page-heading">I’m Caio. I’m learning to build things that help people.</h1>
          <div className="mt-8 space-y-6">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="page-copy">
                {paragraph}
              </p>
            ))}
          </div>
        </section>
        <aside className="space-y-8">
          <div className="rounded-3xl border border-teal-100 bg-teal-50 px-8 py-12 dark:border-teal-900 dark:bg-teal-950/40">
            <div aria-hidden="true" className="text-8xl font-bold tracking-tighter text-teal-700 dark:text-teal-400">
              CL<span className="text-teal-400 dark:text-teal-600">.</span>
            </div>
            <p className="mt-10 text-xl font-bold text-zinc-800 dark:text-zinc-100">Caio Ligabo</p>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Student. Builder. Community leader.
            </p>
            <dl className="mt-8 space-y-5 border-t border-teal-200 pt-6 text-sm dark:border-teal-900">
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Based in</dt>
                <dd className="mt-1 font-medium text-zinc-800 dark:text-zinc-200">Utah, United States</dd>
              </div>
              <div>
                <dt className="text-zinc-500 dark:text-zinc-400">Studying</dt>
                <dd className="mt-1 font-medium text-zinc-800 dark:text-zinc-200">
                  Software Engineering · Ensign College
                </dd>
              </div>
            </dl>
          </div>
          <AboutContactLinks />
        </aside>
      </div>
    </PageShell>
  );
}
