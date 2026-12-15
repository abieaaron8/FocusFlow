import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Menu, Search } from 'lucide-react';
import { ACADEMIC_TERMS, INITIAL_NOTIFICATIONS } from '../../constants/mockData.js';
import { ThemeToggle } from '../common/ThemeToggle.jsx';

export function Topbar({
  pageTitle,
  term,
  onTermChange,
  isDark,
  onToggleTheme,
  onOpenMobileMenu,
}) {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <header className="ff-topbar px-3 px-md-4 py-2">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 gap-md-3">
        <div className="d-flex align-items-center gap-2 gap-md-3 min-w-0">
          <button
            type="button"
            className="btn ff-btn ff-btn-secondary ff-btn-sm p-2 d-lg-none"
            onClick={onOpenMobileMenu}
            aria-label="Open workspace navigation"
          >
            <Menu size={17} aria-hidden="true" />
          </button>
          <div>
            <h1 className="h6 fw-semibold mb-0">{pageTitle}</h1>
            <span className="small text-body-secondary d-none d-sm-inline">
              Academic Operations Workspace
            </span>
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className="d-none d-xl-flex align-items-center position-relative">
            <Search
              size={14}
              className="position-absolute ms-3 text-body-secondary"
              aria-hidden="true"
            />
            <input
              type="search"
              className="form-control form-control-sm ps-5"
              placeholder="Quick jump or search..."
              aria-label="Workspace search"
            />
          </div>

          <select
            className="form-select form-select-sm w-auto ff-tabular"
            value={term}
            onChange={(e) => onTermChange(e.target.value)}
            aria-label="Academic term"
          >
            {ACADEMIC_TERMS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="position-relative">
            <button
              type="button"
              className="btn ff-btn ff-btn-secondary ff-btn-sm position-relative p-2"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Toggle notifications"
              aria-expanded={notifOpen}
            >
              <Bell size={15} aria-hidden="true" />
              {unreadCount > 0 && (
                <span className="ff-badge ff-badge-matcha ff-tabular">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="ff-popover-panel p-3">
                <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                  <span className="small fw-semibold">Notifications</span>
                  <button
                    type="button"
                    className="btn ff-btn ff-btn-ghost ff-btn-sm py-0 px-2"
                    onClick={markAllRead}
                  >
                    Mark read
                  </button>
                </div>
                <div className="d-flex flex-column gap-2">
                  {notifications.map((item) => (
                    <div
                      key={item.id}
                      className={`p-2 rounded-3 ${
                        item.unread ? 'ff-surface-secondary' : ''
                      }`}
                    >
                      <div className="small fw-medium">{item.title}</div>
                      <div className="small text-body-secondary">
                        {item.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

          <Link
            to="/profile"
            className="ff-avatar text-decoration-none"
            aria-label="Open administrator profile"
            title="Dr. Kenji Takahashi"
          >
            KT
          </Link>
        </div>
      </div>
    </header>
  );
}
