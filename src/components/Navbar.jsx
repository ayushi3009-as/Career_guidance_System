import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className="navbar">
        <h1 className="logo">CareerGuide</h1>

        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {[
            ['/', 'Home'],
            ['/careers', 'Explore'],
            ['/saved', 'Saved'],
            ['/quiz', 'Quiz'],
            ['/compare', 'Compare'],
            ['/skill-gap', 'Skill Gap'],
            ['/blog', 'Blog'],
            ['/college-suggestions', 'College Suggestion'],
            ['/calendar', 'Career Calendar'],
            ['/success-stories', 'Success Stories'],
            ['/resume-tips', 'Resume Tips'],
          ].map(([path, label]) => (
            <Link to={path} key={label} onClick={closeMenu}>{label}</Link>
          ))}
        </div>

        <div className="actions">
          <button onClick={() => setDarkMode(!darkMode)} className="mode-toggle">
            {darkMode ? '🌞' : '🌙'}
          </button>
          <div className={`hamburger ${menuOpen ? 'open' : ''}`} onClick={toggleMenu}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
