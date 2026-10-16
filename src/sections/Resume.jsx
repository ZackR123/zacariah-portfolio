function Resume() {
  const resumeUrl = `${import.meta.env.BASE_URL}resume/Zacariah-Regalado-Resume.pdf?v=2026-10-16`;
  return (
    <section
      className="content-section"
      id="resume"
      aria-labelledby="resume-heading"
    >
      <div className="section-heading">
        <p className="section-label">Resume</p>
        <h2 id="resume-heading">A closer look at my experience.</h2>
      </div>

      <div className="resume-content">
        <p>
          View my complete resume for additional details about my education,
          technical projects, work experience, and certifications.
        </p>

        <div className="resume-actions">
          <a
            className="button button-primary"
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            View Resume
          </a>

          <a
            className="button button-secondary"
            href={resumeUrl}
            download="Zacariah-Regalado-Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;
