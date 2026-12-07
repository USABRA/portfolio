import { profile } from "@/data/profile";

const links = [
  { label: "Find me on GitHub", href: profile.github },
  { label: "Explore Lumina Connection", href: "https://luminaconnection.com" },
  { label: "Follow the Innovation Club", href: "https://www.instagram.com/ensign_innovation_club/" },
];

export default function AboutContactLinks() {
  return (
    <nav aria-label="Connect with Caio" className="flex flex-col items-start gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="py-1 text-sm font-semibold text-teal-700 hover:underline dark:text-teal-400"
        >
          {link.label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </nav>
  );
}
