import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { PUBLIC_NAV_LINKS } from '../../constants/navigation.js';
import { useScrollNavbar } from '../../hooks/useScrollNavbar.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';
import { Button } from '../common/Button.jsx';

export function Navbar({ isDark, onToggleTheme, onOpenLogin }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isScrolled = useScrollNavbar(16);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (item, event) => {
    setMobileOpen(false);

    if (item.label === 'Contact' && location.pathname === '/contact') {
      return;
    }

    event.preventDefault();
    const targetId = item.hash.replace('#', '');

    if (location.pathname !== '/') {
      navigate(`/${item.hash}`);
      return;
    }

    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="ff-navbar-wrap">
      <div className="container">
        <nav
          className={`navbar navbar-expand-lg px-3 px-md-4 py-2 ff-navbar-glass ${
            isScrolled ? 'is-scrolled' : ''
          }`}
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            className="ff-wordmark me-3"
            onClick={() => setMobileOpen(false)}
          >
            FocusFlow
          </Link>

          <div className="d-flex align-items-center gap-2 ms-auto d-lg-none">
            <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
            <button
              type="button"
              className="btn ff-btn ff-btn-secondary ff-btn-sm p-2"
              aria-expanded={mobileOpen}
              aria-controls="ff-public-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>

          <div
            id="ff-public-nav"
            className={`collapse navbar-collapse ${mobileOpen ? 'show' : ''}`}
          >
            <ul className="navbar-nav mx-lg-auto gap-1 pt-3 pt-lg-0">
              {PUBLIC_NAV_LINKS.map((item) => {
                const isContactPage =
                  item.label === 'Contact' && location.pathname === '/contact';
                return (
                  <li className="nav-item" key={item.label}>
                    <a
                      href={item.hash}
                      onClick={(e) => handleNavClick(item, e)}
                      className={`nav-link ff-nav-link ${
                        isContactPage ? 'is-active' : ''
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="d-flex align-items-center gap-2 pt-3 pt-lg-0 pb-2 pb-lg-0">
              <div className="d-none d-lg-block">
                <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
              </div>
              <Button variant="primary" size="sm" onClick={onOpenLogin}>
                Login
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
