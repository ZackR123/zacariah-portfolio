function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-heading">
      <div className="hero-content">
        <p className="hero-eyebrow">Hello, I’m</p>

        <h1 id="hero-heading">Zacariah Regalado</h1>

        <p className="hero-title">
          Applied Computer Science Student
          <span aria-hidden="true"> · </span>
          Frontend &amp; Full-Stack Developer
        </p>

        <p className="hero-introduction">
          Applied Computer Science student at Northern Arizona University
          building practical web applications and data-driven solutions.
          Experienced in React, full-stack development, and collaborative
          software projects. Seeking software engineering and technical
          opportunities where I can contribute and grow.
        </p>

        <div className="hero-actions" aria-label="Portfolio links">
          <a className="button button-primary" href="#projects">
            View Projects
          </a>
          <a className="button button-secondary" href="#resume">
            View Resume
          </a>
          <a
            className="text-link"
            href="https://github.com/ZackR123"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-link"
            href="https://www.linkedin.com/in/zacariahregalado"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export default Hero