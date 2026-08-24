const contactLinks = [
  {
    label: 'Email',
    value: 'zregalado31@gmail.com',
    href: 'mailto:zregalado31@gmail.com',
  },
  {
    label: 'GitHub',
    value: 'github.com/ZackR123',
    href: 'https://github.com/ZackR123',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/zacariahregalado',
    href: 'https://www.linkedin.com/in/zacariahregalado',
  },
]

function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-introduction">
        <p className="section-label">Contact</p>
        <h2 id="contact-heading">Let’s connect.</h2>
        <p>
          I’m interested in software engineering internships, frontend and
          full-stack development roles, and early-career technical
          opportunities.
        </p>
      </div>

      <ul className="contact-list">
        {contactLinks.map((link) => (
          <li key={link.label}>
            <span>{link.label}</span>
            <a
              href={link.href}
              target={link.label === 'Email' ? undefined : '_blank'}
              rel={link.label === 'Email' ? undefined : 'noreferrer'}
            >
              {link.value}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contact