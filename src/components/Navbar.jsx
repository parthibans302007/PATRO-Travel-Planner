import React, { useState } from 'react';

export default function Navbar({ currentView, setCurrentView, isLoggedIn, onLogout }) {
  const [menuActive, setMenuActive] = useState(false);

  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  const handleNavClick = (view, e) => {
    e.preventDefault();
    setMenuActive(false);
    setCurrentView(view);
  };

  const scrollToSection = (id, e) => {
    e.preventDefault();
    setMenuActive(false);
    
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    } else {
      setCurrentView('home');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          window.scrollTo({
            top: el.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      }, 100);
    }
  };

  return (
    <nav>
      <div className="logo" onClick={(e) => handleNavClick('home', e)}>PATRO</div>

      <ul className={`nav-links ${menuActive ? 'active' : ''}`} id="navLinks">
        <li>
          <a
            href="#"
            className={currentView === 'home' ? 'active' : ''}
            onClick={(e) => handleNavClick('home', e)}
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#"
            className={currentView === 'explore' || currentView === 'trip' ? 'active' : ''}
            onClick={(e) => handleNavClick('explore', e)}
          >
            Explore
          </a>
        </li>
        <li>
          <a href="#about" onClick={(e) => scrollToSection('about', e)}>
            About
          </a>
        </li>
        <li>
          <a href="#contact" onClick={(e) => scrollToSection('contact', e)}>
            Contact
          </a>
        </li>
        {isLoggedIn && (
          <li>
            <a href="#" onClick={(e) => { e.preventDefault(); onLogout(); }} className="btn-logout">
              Logout
            </a>
          </li>
        )}
      </ul>

      <div className={`hamburger ${menuActive ? 'active' : ''}`} id="hamburgerBtn" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </nav>
  );
}
