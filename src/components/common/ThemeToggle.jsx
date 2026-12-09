import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ isDark, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`btn ff-btn ff-btn-secondary ff-btn-sm ${className}`.trim()}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? (
        <Sun size={15} strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon size={15} strokeWidth={1.75} aria-hidden="true" />
      )}
      <span className="d-none d-sm-inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  );
}
