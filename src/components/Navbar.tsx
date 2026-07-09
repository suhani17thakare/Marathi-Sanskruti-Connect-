import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';
import cepLogo from '../assets/CEP logo.png';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'light');

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Festivals', path: '/festivals' },
    { name: 'Heritage', path: '/heritage' },
    { name: 'Arts', path: '/arts' },
    { name: 'Food', path: '/food' },
    { name: 'Books', path: '/books' },
    { name: 'Games', path: '/games' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="nav-logo">
          <img src={cepLogo} alt="CEP Logo" className="nav-logo-img" />
          <span className="nav-logo-text">मराठी संस्कृती <span className="logo-eng">Connect</span></span>
        </Link>
        
        <div className="nav-desktop">
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path} 
                  className={({isActive}) => isActive ? "nav-link active" : "nav-link"}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          
          <div className="nav-actions">
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <Link to="/auth" className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
              Login / Profile
            </Link>
          </div>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isOpen && (
        <div className="mobile-drawer glass-panel">
          <ul className="mobile-nav-menu">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink 
                  to={link.path} 
                  className={({isActive}) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}
                  onClick={toggleMenu}
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mobile-nav-actions">
            <button onClick={toggleTheme} className="theme-toggle" style={{ marginRight: '15px' }}>
              {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
            </button>
            <Link to="/auth" className="btn-primary" onClick={toggleMenu}>
              Login / Profile
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
