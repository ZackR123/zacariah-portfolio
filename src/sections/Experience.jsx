import { experiences } from '../data/experience'

function Experience() {
  return (
    <section
      className="content-section"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="section-heading">
        <p className="section-label">Experience</p>
        <h2 id="experience-heading">
          Responsibility, communication, and practical problem solving.
        </h2>
      </div>

      <div className="experience-list">
        {experiences.map((experience) => (
          <article
            className="experience-item"
            key={`${experience.organization}-${experience.role}`}
          >
            <div className="experience-header">
              <div>
                <h3>{experience.role}</h3>
                <p className="experience-organization">
                  {experience.organization}
                </p>
              </div>

              <div className="experience-details">
                <p>{experience.dates}</p>
                <p>{experience.location}</p>
              </div>
            </div>

            <ul>
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience