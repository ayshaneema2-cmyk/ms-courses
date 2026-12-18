import { useState, useRef, useEffect } from 'react';
import logoMsCap from '../assets/logo-ms-cap.svg';
import logoSolutions from '../assets/logo-solutions.svg';
import arrowDownBlue from '../assets/arrow-down-blue.svg';
import { BATCH_OPTIONS, type BatchCourse } from '../data/landingData';

interface NavbarProps {
  currentBatch: BatchCourse;
  onSelectBatch: (batch: BatchCourse) => void;
  onLoginClick: () => void;
}

export default function Navbar({ currentBatch, onSelectBatch, onLoginClick }: NavbarProps) {
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('Courses');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 40);
    }
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setCoursesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (label: string, href: string) => {
    setActiveNav(label);
    setMobileOpen(false);
    setCoursesOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBatchPick = (batch: BatchCourse) => {
    setActiveNav('Courses');
    setCoursesOpen(false);
    setMobileOpen(false);
    onSelectBatch(batch);
  };

  return (
    <header
      className={`navbar-wrapper ${isScrolled ? 'is-scrolled' : ''}`}
      data-node-id="84:3939"
    >
      <nav className="navbar-pill" aria-label="Primary Navigation">
        <a
          href="#hero"
          className="navbar-logo"
          aria-label="MS Solutions Home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('Home', '#hero');
          }}
        >
          <img
            src={logoMsCap}
            alt="MS"
            className="navbar-logo-cap"
            width={44}
            height={41}
          />
          <img
            src={logoSolutions}
            alt="SOLUTIONS"
            className="navbar-logo-solutions"
            width={44}
            height={6}
          />
        </a>

        <div className="navbar-links">
          <button
            type="button"
            className={`navbar-link ${activeNav === 'Home' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('Home', '#hero')}
          >
            Home
          </button>
          <button
            type="button"
            className={`navbar-link ${activeNav === 'About' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('About', '#why-choose-us')}
          >
            About
          </button>

          <div className="navbar-dropdown-wrap" ref={dropdownRef}>
            <button
              type="button"
              className={`navbar-link navbar-link-courses ${activeNav === 'Courses' ? 'is-active' : ''}`}
              aria-expanded={coursesOpen}
              aria-haspopup="menu"
              onClick={() => {
                setActiveNav('Courses');
                setCoursesOpen((prev) => !prev);
              }}
            >
              <span>Courses</span>
              <img
                src={arrowDownBlue}
                alt=""
                className={`navbar-chevron ${coursesOpen ? 'is-rotated' : ''}`}
                width={24}
                height={24}
              />
            </button>
            {coursesOpen && (
              <div className="navbar-dropdown-menu" role="menu">
                {BATCH_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={currentBatch === item.id}
                    className={`navbar-dropdown-item ${currentBatch === item.id ? 'is-selected' : ''}`}
                    onClick={() => handleBatchPick(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className={`navbar-link ${activeNav === 'Blog' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('Blog', '#batches')}
          >
            Blog
          </button>
          <button
            type="button"
            className={`navbar-link ${activeNav === 'Contact' ? 'is-active' : ''}`}
            onClick={() => handleNavClick('Contact', '#book-seat')}
          >
            Contact
          </button>
        </div>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-login-btn"
            onClick={onLoginClick}
          >
            Login
          </button>
          <button
            type="button"
            className="navbar-mobile-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="navbar-mobile-drawer">
          <button type="button" onClick={() => handleNavClick('Home', '#hero')}>
            Home
          </button>
          <button type="button" onClick={() => handleNavClick('About', '#why-choose-us')}>
            About
          </button>
          <div className="navbar-mobile-courses">
            <span className="navbar-mobile-courses-label">Courses</span>
            <div className="navbar-mobile-courses-list">
              {BATCH_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={currentBatch === item.id ? 'is-selected' : ''}
                  onClick={() => handleBatchPick(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <button type="button" onClick={() => handleNavClick('Blog', '#batches')}>
            Blog
          </button>
          <button type="button" onClick={() => handleNavClick('Contact', '#book-seat')}>
            Contact
          </button>
        </div>
      )}
    </header>
  );
}
