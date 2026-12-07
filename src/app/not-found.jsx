import Link from "next/link";
import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <h1 className="page-heading">Page not found.</h1>
      <p className="page-copy mt-6">That page isn’t part of this portfolio.</p>
      <Link href="/" className="mt-6 inline-block font-semibold text-teal-700 dark:text-teal-400">
        Return to home →
      </Link>
    </PageShell>
  );
}
