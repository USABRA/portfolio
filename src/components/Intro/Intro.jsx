import Image from "next/image";

const socialLinks = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/",
  },
  {
    name: "X",
    icon: "x",
    href: "https://x.com/",
  },
  {
    name: "GitHub",
    icon: "github",
    href: "https://github.com/",
  },
];

export default function Intro() {
  return (
    <section className="home-intro" aria-labelledby="intro-title">
      <Image
        src="/about/portrait.png"
        alt="Profile portrait"
        width={64}
        height={64}
        priority
        className="home-avatar"
      />

      <h1 id="intro-title">
        Software engineer, father, and believer
      </h1>

      <p className="home-bio">
        Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi
        Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi
        Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi
        Lorem ipsum dolor sit amet consectetur adipiscing elit Ut et massa mi..
      </p>

      <nav className="home-socials" aria-label="Social media">
        {socialLinks.map((social) => (
          <a
            key={social.icon}
            href={social.href}
            aria-label={social.name}
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={`/about/${social.icon}-light.svg`}
              alt=""
              width={20}
              height={20}
              className="dark:hidden"
            />

            <Image
              src={`/about/${social.icon}-dark.svg`}
              alt=""
              width={20}
              height={20}
              className="hidden dark:block"
            />
          </a>
        ))}
      </nav>
    </section>
  );
}
