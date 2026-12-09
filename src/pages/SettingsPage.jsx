import { useState } from 'react';
import { motion } from 'framer-motion';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

export default function SettingsPage({ isDark, onToggleTheme, term, onTermChange }) {
  const [activeTab, setActiveTab] = useState('Institution');
  const [toast, setToast] = useState('');
  const [prefs, setPrefs] = useState({
    universityName: 'Northbridge University',
    registrarEmail: 'registrar@focusflow.edu',
    attendanceThreshold: '85',
    autoWaitlist: true,
    examModerationLock: true,
    digestEmails: true,
    absenceAlerts: true,
  });

  const togglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    setToast('System settings saved');
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="d-flex flex-column gap-4"
    >
      <div>
        <h2 className="h4 fw-semibold mb-1">System Settings</h2>
        <p className="small text-body-secondary mb-0">
          Configure institutional governance, notification channels, and visual
          preferences.
        </p>
      </div>

      <div className="d-flex flex-wrap gap-2">
        {['Institution', 'Academic Rules', 'Notifications', 'Appearance'].map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`btn ff-btn ff-btn-sm ${
                activeTab === tab ? 'ff-btn-primary' : 'ff-btn-secondary'
              }`}
            >
              {tab}
            </button>
          ),
        )}
      </div>

      <Card className="p-4 p-md-5">
        <form onSubmit={handleSave} className="d-flex flex-column gap-4">
          {activeTab === 'Institution' && (
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label htmlFor="ff-set-univ" className="form-label small fw-medium">
                  Institution Name
                </label>
                <input
                  id="ff-set-univ"
                  type="text"
                  className="form-control"
                  value={prefs.universityName}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, universityName: e.target.value }))
                  }
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="ff-set-email" className="form-label small fw-medium">
                  Registrar Contact Email
                </label>
                <input
                  id="ff-set-email"
                  type="email"
                  className="form-control"
                  value={prefs.registrarEmail}
                  onChange={(e) =>
                    setPrefs((p) => ({ ...p, registrarEmail: e.target.value }))
                  }
                />
              </div>
              <div className="col-12 col-md-6">
                <label htmlFor="ff-set-term" className="form-label small fw-medium">
                  Default Active Term
                </label>
                <select
                  id="ff-set-term"
                  className="form-select"
                  value={term}
                  onChange={(e) => onTermChange(e.target.value)}
                >
                  <option>Fall 2026</option>
                  <option>Spring 2026</option>
                  <option>Summer 2026</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'Academic Rules' && (
            <div className="d-flex flex-column gap-3">
              <div className="row g-3">
                <div className="col-12 col-md-4">
                  <label htmlFor="ff-set-att" className="form-label small fw-medium">
                    Minimum Attendance Threshold (%)
                  </label>
                  <input
                    id="ff-set-att"
                    type="number"
                    min="50"
                    max="100"
                    className="form-control ff-tabular"
                    value={prefs.attendanceThreshold}
                    onChange={(e) =>
                      setPrefs((p) => ({
                        ...p,
                        attendanceThreshold: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="small fw-semibold">
                    Automatic Course Waitlist Promotion
                  </div>
                  <div className="small text-body-secondary">
                    Notify and enroll waitlisted students when seats open.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.autoWaitlist}
                  aria-label="Toggle automatic waitlist promotion"
                  onClick={() => togglePref('autoWaitlist')}
                  className={`ff-switch-btn ${prefs.autoWaitlist ? 'is-on' : ''}`}
                >
                  <span className="ff-switch-knob" />
                </button>
              </div>

              <div className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="small fw-semibold">
                    Dual-Chair Examination Moderation Lock
                  </div>
                  <div className="small text-body-secondary">
                    Require department chair approval before final transcript
                    release.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.examModerationLock}
                  aria-label="Toggle dual-chair moderation lock"
                  onClick={() => togglePref('examModerationLock')}
                  className={`ff-switch-btn ${
                    prefs.examModerationLock ? 'is-on' : ''
                  }`}
                >
                  <span className="ff-switch-knob" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Notifications' && (
            <div className="d-flex flex-column gap-3">
              <div className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="small fw-semibold">
                    Daily Attendance Exception Digest
                  </div>
                  <div className="small text-body-secondary">
                    Deliver morning attendance summaries to department advisors.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.digestEmails}
                  aria-label="Toggle daily attendance digest"
                  onClick={() => togglePref('digestEmails')}
                  className={`ff-switch-btn ${prefs.digestEmails ? 'is-on' : ''}`}
                >
                  <span className="ff-switch-knob" />
                </button>
              </div>

              <div className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-3">
                <div>
                  <div className="small fw-semibold">
                    Quiet Absence Threshold Alerts
                  </div>
                  <div className="small text-body-secondary">
                    Notify advisors when a student drops below minimum presence.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={prefs.absenceAlerts}
                  aria-label="Toggle absence threshold alerts"
                  onClick={() => togglePref('absenceAlerts')}
                  className={`ff-switch-btn ${
                    prefs.absenceAlerts ? 'is-on' : ''
                  }`}
                >
                  <span className="ff-switch-knob" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'Appearance' && (
            <div className="ff-card-subtle p-4 d-flex align-items-center justify-content-between gap-3">
              <div>
                <div className="small fw-semibold">
                  Dark Interface Theme
                </div>
                <div className="small text-body-secondary">
                  Switch between warm Japanese Washi Light and Deep Forest Dark.
                </div>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={isDark}
                aria-label="Toggle dark theme"
                onClick={onToggleTheme}
                className={`ff-switch-btn ${isDark ? 'is-on' : ''}`}
              >
                <span className="ff-switch-knob" />
              </button>
            </div>
          )}

          <div className="d-flex justify-content-end pt-2 border-top">
            <Button type="submit" variant="primary">
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
