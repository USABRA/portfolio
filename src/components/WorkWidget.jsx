import BrandIcon from "./BrandIcon";

const experiences = [
  { company: "Slack", icon: "slack", period: "2016 - Present" },
  { company: "Spotify", icon: "spotify", period: "2014 - 2015" },
  { company: "Audible", icon: "audible", period: "2012 - 2013" },
  { company: "Microsoft", icon: "microsoft", period: "2010 - 2011" },
];

export default function WorkWidget() {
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
          <rect x="3" y="7" width="18" height="14" rx="3" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12a24 24 0 0 0 18 0M10 13v2h4v-2" />
        </svg>

        Work
      </h2>

      <p className="home-card-description">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Ut et massa mi.
      </p>

      <ul className="home-work-list">
        {experiences.map((experience) => (
          <li key={experience.company} className="home-work-item">
            <span className="home-brand">
              <BrandIcon name={experience.icon} />
            </span>

            <div className="home-work-details">
              <h3>{experience.company}</h3>

              <div className="home-work-meta">
                <span>Software Engineer</span>
                <span>{experience.period}</span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
