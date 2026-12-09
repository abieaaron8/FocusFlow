import { NavLink, Link } from 'react-router-dom';
import { ArrowLeft, X } from 'lucide-react';
import {
  SIDEBAR_PRIMARY_NAV,
  SIDEBAR_ACCOUNT_NAV,
} from '../../constants/navigation.js';
import { IconMapper } from '../common/IconMapper.jsx';

function SidebarContent({ onNavigate }) {
  return (
    <div className="d-flex flex-column h-100 p-3">
      <div className="d-flex align-items-center justify-content-between px-2 py-2 mb-3">
        <Link to="/" className="ff-wordmark" onClick={onNavigate}>
          FocusFlow
        </Link>
        <span className="ff-badge ff-badge-matcha">ERP</span>
      </div>

      <nav aria-label="Workspace navigation" className="flex-grow-1">
        <div className="d-flex flex-column gap-1 mb-4">
          {SIDEBAR_PRIMARY_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `ff-sidebar-link ${isActive ? 'is-active' : ''}`
              }
            >
              <IconMapper
                name={item.icon}
                size={17}
                className="ff-sidebar-icon"
              />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="border-top pt-3 d-flex flex-column gap-1">
          {SIDEBAR_ACCOUNT_NAV.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={({ isActive }) =>
                `ff-sidebar-link ${isActive ? 'is-active' : ''}`
              }
            >
              <IconMapper
                name={item.icon}
                size={17}
                className="ff-sidebar-icon"
              />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      <div className="border-top pt-3 mt-3">
        <Link to="/" className="ff-sidebar-link" onClick={onNavigate}>
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Public Overview</span>
        </Link>
      </div>
    </div>
  );
}

export function Sidebar({ isMobileOpen, onCloseMobile }) {
  return (
    <>
      <aside className="ff-sidebar d-none d-lg-flex">
        <SidebarContent />
      </aside>

      {isMobileOpen && (
        <>
          <div
            className="ff-mobile-drawer-backdrop d-lg-none"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            className="ff-mobile-drawer d-lg-none"
            aria-label="Mobile navigation"
          >
            <div className="d-flex justify-content-end px-3 pt-3">
              <button
                type="button"
                className="btn ff-btn ff-btn-ghost ff-btn-sm p-2"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <SidebarContent onNavigate={onCloseMobile} />
          </aside>
        </>
      )}
    </>
  );
}
