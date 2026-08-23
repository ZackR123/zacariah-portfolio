import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section
      className="projects-section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="projects-header">
        <p className="section-label">Projects</p>
        <h2 id="projects-heading">Selected work and technical projects.</h2>
        <p>
          Collaborative applications, independent development, and data
          projects that demonstrate how I approach practical problems.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard project={project} key={project.title} />
        ))}
      </div>
    </section>
  )
}

export default Projects