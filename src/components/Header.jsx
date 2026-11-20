function Header() {
  return (
    <header className="site-header">
      <nav className="container nav">
        <h1 className="logo">Portfolio</h1>
        <ul className="nav-links">
          <li>
            <a href="#about">À propos</a>
          </li>
          <li>
            <a href="#skills">Compétences</a>
          </li>
          <li>
            <a href="#projects">Projets</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
