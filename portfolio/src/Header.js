import { useState, useEffect } from 'react';
import logo from './assets/logo.svg';
import './style/Header.css';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = ['inicio', 'sobre', 'habilidades', 'projetos', 'contato'];
      const scrollPosition = window.scrollY + 180;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  const scrollToSection = (id) => {
    closeMenu();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'inicio', label: 'Início' },
    { id: 'sobre', label: 'Sobre & Carreira' },
    { id: 'habilidades', label: 'Habilidades' },
    { id: 'projetos', label: 'Projetos' },
    { id: 'contato', label: 'Contato' },
  ];

  return (
    <div className="Header">
      <header className={`App-header ${scrolled ? 'scrolled' : ''}`}>
        <div
          className="Logo-container"
          onClick={() => scrollToSection('inicio')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && scrollToSection('inicio')}
        >
          <img src={logo} className="Logo" alt="Logo Danilo Martins Merlo" />
          <div className="Brand-text">
            <span className="Brand-name">Danilo Merlo</span>
            <span className="Brand-tag">{'// eng. computação'}</span>
          </div>
        </div>

        {/* Menu Desktop */}
        <nav className="Button-container" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="Header-actions">
          <a
            href="https://github.com/DaniloMartinsMerlo"
            target="_blank"
            rel="noopener noreferrer"
            className="Header-github-btn"
          >
            GitHub
          </a>
          <button
            className="Header-cta-btn"
            onClick={() => scrollToSection('contato')}
          >
            Fale Comigo
          </button>
        </div>

        {/* Botão Hamburguer (Mobile) */}
        <button
          className={`Hamburger ${menuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Menu Lateral (Mobile) */}
      <div className={`Mobile-menu ${menuOpen ? 'open' : ''}`}>
        <div className="Mobile-menu-content">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
          <a
            href="https://github.com/DaniloMartinsMerlo"
            target="_blank"
            rel="noopener noreferrer"
            className="Mobile-external-btn"
            onClick={closeMenu}
          >
            Acessar GitHub ↗
          </a>
          <img src={logo} className="Mobile-logo" alt="logo" />
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && <div className="Menu-overlay" onClick={closeMenu}></div>}
    </div>
  );
}

export default Header;
