import BrandIcon from "./BrandIcon";

const skills = [
  { name: "HTML", icon: "html", level: 35 },
  { name: "CSS", icon: "css", level: 35 },
  { name: "JavaScript", icon: "javascript", level: 35 },
];

export default function SkillsWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m13 2-9 12h7l-1 8 10-13h-7z" />
        </svg>

        Skills
      </h2>

      <p className="home-card-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Ut et massa mi.
      </p>

      <ul className="home-skills-list">
        {skills.map((skill) => (
          <li key={skill.name} className="home-skill-item">
            <span className="home-brand">
              <BrandIcon name={skill.icon} />
            </span>

            <div className="home-skill-details">
              <h3>{skill.name}</h3>

              <div
                className="home-progress"
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span style={{ width: `${skill.level}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
