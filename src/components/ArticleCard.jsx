import Link from "next/link";

// eslint-disable-next-line react/prop-types
export default function ArticleCard({ date, title, text, slug }) {
  return (
    <article className="py-6">
      <p className="border-l-2 border-zinc-200 pl-3 text-sm text-zinc-500 dark:border-zinc-600 dark:text-zinc-400">
        {date}
      </p>
      <h2 className="mt-3 text-base font-semibold text-zinc-800 dark:text-zinc-100">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{text}</p>
      <Link
        href={`/articles/${slug}/`}
        aria-label={`Read article: ${title}`}
        className="mt-3 inline-block text-sm font-medium text-teal-700 dark:text-teal-400"
      >
        Read article <span aria-hidden="true">›</span>
      </Link>
    </article>
  );
}
