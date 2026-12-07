import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { articles } from "@/data/articles";

// Generate each article at build time for GitHub Pages.
// eslint-disable-next-line react-refresh/only-export-components
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

// eslint-disable-next-line react-refresh/only-export-components, react/prop-types
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  return { title: article?.title ?? "Article not found", description: article?.text };
}

// eslint-disable-next-line react/prop-types
export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  return (
    <PageShell active="Home">
      <article className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400">
          ← Back to home
        </Link>
        <p className="mb-5 mt-10 text-sm text-zinc-500 dark:text-zinc-400">
          {article.date} · {article.category} · Caio Ligabo
        </p>
        <h1 className="page-heading">{article.title}</h1>
        <p className="page-copy mt-6">{article.text}</p>
        {article.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">{section.heading}</h2>
            <p className="page-copy mt-4">{section.text}</p>
          </section>
        ))}
      </article>
    </PageShell>
  );
}
