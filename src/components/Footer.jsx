function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <p>© {currentYear} Zacariah Regalado</p>
        <p>Built with React and Vite.</p>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  )
}

export default Footer