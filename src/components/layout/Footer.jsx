import { Link } from 'react-router-dom';
import { FOOTER_GROUPS } from '../../constants/navigation.js';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {

  return (
    <footer className="ff-footer py-5 mt-auto">
      <div className="container py-2">
        <div className="row g-4 justify-content-between">
          <div className="col-12 col-lg-4">
            <Link to="/" className="ff-wordmark d-inline-block mb-3">
              FocusFlow
            </Link>
            <p className="small text-body-secondary mb-3 ff-lead-copy">
              Calm, structured academic infrastructure for modern universities.
              Designed for clarity across admissions, attendance, examinations,
              and faculty governance.
            </p>
            <p className="small text-body-secondary mb-0">
              Cambridge · Tokyo · Zurich
            </p>
          </div>

          <div className="col-12 col-lg-7">
            <div className="row g-4">
              {FOOTER_GROUPS.map((group) => (
                <div className="col-6 col-sm-4" key={group.heading}>
                  <h3 className="small fw-semibold mb-3">{group.heading}</h3>
                  <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.to} className="ff-footer-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border-top mt-5 pt-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
          <p className="small text-body-secondary mb-0">
            &copy; {CURRENT_YEAR} FocusFlow Academic Systems. All rights reserved.
          </p>
          <div className="d-flex gap-3">
            <Link to="/contact" className="ff-footer-link small">
              Support Desk
            </Link>
            <Link to="/settings" className="ff-footer-link small">
              System Preferences
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
