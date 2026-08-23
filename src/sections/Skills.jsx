import { skillCategories } from '../data/skills'

function Skills() {
  return (
    <section
      className="content-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="section-heading">
        <p className="section-label">Skills</p>
        <h2 id="skills-heading">Tools I use to build and collaborate.</h2>
      </div>

      <div className="skills-grid">
        {skillCategories.map((category) => (
          <article className="skill-category" key={category.title}>
            <h3>{category.title}</h3>

            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Skills