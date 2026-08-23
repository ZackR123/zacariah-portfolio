function ProjectCard({ project }) {
  const {
    title,
    description,
    technologies,
    role,
    status,
    image,
    github,
    demo,
    collaborative,
  } = project

  return (
    <article className="project-card">
      <div className="project-image">
        {image ? (
          <img src={image} alt={`${title} screenshot`} />
        ) : (
          <span>Project screenshot coming soon</span>
        )}
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span className={`project-status status-${status.toLowerCase().replaceAll(' ', '-')}`}>
            {status}
          </span>
          {collaborative && <span className="team-label">Team Project</span>}
        </div>

        <h3>{title}</h3>
        <p className="project-description">{description}</p>

        <div className="project-role">
          <h4>My contribution</h4>
          <p>{role}</p>
        </div>

        <ul className="technology-list" aria-label={`${title} technologies`}>
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        {(demo || github) && (
          <div className="project-links">
            {demo && (
              <a href={demo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}

export default ProjectCard