const experiences = [
  { name: "Ensign College", initials: "EC", role: "Software Engineering student", period: "2026 – Present" },
  { name: "Innovation Club", initials: "IC", role: "Founder & President", period: "2026 – Present" },
  { name: "Lumina Connection", initials: "LC", role: "Personal product project", period: "In development" },
];

export default function WorkWidget() {
  return (
    <section className="home-card">
      <h2 className="home-card-title">Education & experience</h2>
      <p className="home-card-description">
        Learning through coursework, building products, and leading a student initiative.
      </p>
      <ul className="home-work-list">
        {experiences.map((experience) => (
          <li key={experience.name} className="home-work-item">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-50 text-xs font-bold text-teal-800 dark:bg-teal-950 dark:text-teal-300"
            >
              {experience.initials}
            </span>
            <div className="home-work-details">
              <h3>{experience.name}</h3>
              <div className="home-work-meta">
                <span>{experience.role}</span>
                <span>{experience.period}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
