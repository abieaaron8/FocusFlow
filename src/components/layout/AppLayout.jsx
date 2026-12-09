import { useState } from 'react';
import { AmbientBackground } from '../common/AmbientBackground.jsx';
import { Watermark } from '../common/Watermark.jsx';
import { Sidebar } from './Sidebar.jsx';
import { Topbar } from './Topbar.jsx';

export function AppLayout({
  children,
  pageTitle,
  term,
  onTermChange,
  isDark,
  onToggleTheme,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="ff-app-shell position-relative">
      <a
        href="#workspace-content"
        className="visually-hidden-focusable position-fixed top-0 start-0 m-2 px-3 py-2 rounded-3 ff-skip-link"
      >
        Skip to workspace content
      </a>

      <AmbientBackground />

      <div className="ff-content-layer d-flex w-100">
        <Sidebar
          isMobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="d-flex flex-column flex-grow-1 min-w-0">
          <Topbar
            pageTitle={pageTitle}
            term={term}
            onTermChange={onTermChange}
            isDark={isDark}
            onToggleTheme={onToggleTheme}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <main id="workspace-content" className="flex-grow-1 p-3 p-md-4 pb-5">
            {children}
          </main>
        </div>
      </div>

      <Watermark />
    </div>
  );
}
