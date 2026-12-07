import BrandIcon from "./BrandIcon";

const skills = [
  { name: "HTML & accessibility", icon: "html", detail: "Semantic structure and usable interfaces" },
  { name: "CSS & responsive design", icon: "css", detail: "Tailwind CSS, layouts, and mobile styles" },
  { name: "JavaScript & React", icon: "javascript", detail: "Components, state, and Next.js pages" },
];

export default function SkillsWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">What I’m learning</h2>
      <p className="home-card-description">Skills I’m practicing in CS 220 and my own projects.</p>
      <ul className="home-skills-list">
        {skills.map((skill) => (
          <li key={skill.name} className="home-skill-item">
            <span className="home-brand" aria-hidden="true">
              <BrandIcon name={skill.icon} />
            </span>
            <div className="home-skill-details">
              <h3>{skill.name}</h3>
              <p className="text-xs leading-5 text-zinc-600 dark:text-zinc-400">{skill.detail}</p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-5 border-t border-zinc-100 pt-4 text-sm leading-6 text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
        Also practicing Git, GitHub pull requests, and teamwork.
      </p>
    </section>
  );
}
