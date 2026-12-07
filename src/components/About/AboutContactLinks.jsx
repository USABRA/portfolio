import Image from "next/image";

const socialLinks = [
  {
    label: "Follow me on X",
    href: "https://x.com/",
    icon: "x",
  },
  {
    label: "Follow me on Github",
    href: "https://github.com/",
    icon: "github",
  },
  {
    label: "Follow me on LinkedIn",
    href: "https://www.linkedin.com/",
    icon: "linkedin",
  },
];

const iconPaths = {
  x: {
    light: "/about/x-light.svg",
    dark: "/about/x-dark.svg",
  },
  github: {
    light: "/about/github-light.svg",
    dark: "/about/github-dark.svg",
  },
  linkedin: {
    light: "/about/linkedin-light.svg",
    dark: "/about/linkedin-dark.svg",
  },
  mail: {
    light: "/about/mail-light.svg",
    dark: "/about/mail-dark.svg",
  },
};

const linkClassName =
  "inline-flex items-center gap-1 py-2 text-base leading-7 text-[#272729] transition-colors hover:text-[#14B8A6] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:text-[#D4D4D8] dark:hover:text-[#2DD4BF] dark:focus-visible:ring-[#2DD4BF] dark:focus-visible:ring-offset-[#17171A]";

export default function AboutContactLinks() {
  return (
    <div className="flex flex-col items-start">
      <nav aria-label="Social media" className="flex flex-col items-start gap-2 p-1">
        {socialLinks.map((link) => (
          <a
            key={link.icon}
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noreferrer"
            className={linkClassName}
          >
            <span aria-hidden="true" className="relative h-6 w-6 shrink-0">
              <Image src={iconPaths[link.icon].light} alt="" width={24} height={24} className="block dark:hidden" />
              <Image src={iconPaths[link.icon].dark} alt="" width={24} height={24} className="hidden dark:block" />
            </span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>

      <div className="border-t border-zinc-100 px-1 py-8 dark:border-zinc-700/40 md:mt-1 md:border-0 md:pb-1 md:py-0 md:dark:mt-6 md:dark:border-t md:dark:py-8">
        <a href="mailto:jane@email.com" className={linkClassName}>
          <span aria-hidden="true" className="relative h-6 w-6 shrink-0">
            <Image src={iconPaths.mail.light} alt="" width={24} height={24} className="block dark:hidden" />
            <Image src={iconPaths.mail.dark} alt="" width={24} height={24} className="hidden dark:block" />
          </span>
          <span>jane@email.com</span>
        </a>
      </div>
    </div>
  );
}
