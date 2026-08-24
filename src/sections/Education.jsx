function Education() {
  return (
    <section
      className="content-section"
      id="education"
      aria-labelledby="education-heading"
    >
      <div className="section-heading">
        <p className="section-label">Education</p>
        <h2 id="education-heading">
          Developing a strong foundation in applied computing.
        </h2>
      </div>

      <article className="education-card">
        <div className="education-header">
          <div>
            <h3>Northern Arizona University</h3>
            <p className="education-degree">Applied Computer Science</p>
          </div>

          <p className="education-date">Expected May 2027</p>
        </div>

        <p className="education-description">
          Coursework and project experience across software engineering,
          database management, web development, operating systems, informatics,
          programming, and data analysis.
        </p>
      </article>
    </section>
  )
}

export default Education
