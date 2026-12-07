import Link from "next/link";

const links = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Uses", path: "/uses" },
];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-100 dark:border-zinc-700/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between sm:py-12">
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-1 text-base leading-7 text-[#272729] dark:text-[#D4D4D8]">
            {links.map((link) => (
              <li key={link.path}>
                <Link
                  className="inline-flex min-h-11 items-center rounded-sm py-2 transition-colors hover:text-teal-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-600 dark:hover:text-teal-400 dark:focus-visible:outline-teal-400"
                  href={link.path}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm leading-6 text-[#71717A] dark:text-[#A1A1AA]">
          © {new Date().getFullYear()} Caio Ligabo. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
