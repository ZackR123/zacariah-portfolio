const navigationItems = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]

function Navigation() {
  return (
    <header className="site-header">
      <nav className="navigation" aria-label="Primary navigation">
        <a className="site-logo" href="#top" aria-label="Zacariah Regalado — home">
          ZR
        </a>

        <ul className="navigation-list">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navigation