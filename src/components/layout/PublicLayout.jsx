import { AmbientBackground } from '../common/AmbientBackground.jsx';
import { Watermark } from '../common/Watermark.jsx';
import { Navbar } from './Navbar.jsx';
import { Footer } from './Footer.jsx';

export function PublicLayout({
  children,
  isDark,
  onToggleTheme,
  onOpenLogin,
}) {
  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <a
        href="#main-content"
        className="visually-hidden-focusable position-fixed top-0 start-0 m-2 px-3 py-2 rounded-3 ff-skip-link"
      >
        Skip to main content
      </a>

      <AmbientBackground />

      <div className="ff-content-layer d-flex flex-column flex-grow-1">
        <Navbar
          isDark={isDark}
          onToggleTheme={onToggleTheme}
          onOpenLogin={onOpenLogin}
        />

        <main id="main-content" className="flex-grow-1">
          {children}
        </main>

        <Footer />
      </div>

      <Watermark />
    </div>
  );
}
