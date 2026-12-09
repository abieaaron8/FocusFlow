import { useState } from 'react';
import { motion } from 'framer-motion';
import { INITIAL_PROFILE, RECENT_ACTIVITIES } from '../constants/mockData.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

export default function ProfilePage() {
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [toast, setToast] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setToast('Administrator profile updated');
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
        <h2 className="h4 fw-semibold mb-1">Administrator Profile</h2>
        <p className="small text-body-secondary mb-0">
          Manage your institutional identity, committee assignments, and audit
          history.
        </p>
      </div>

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <Card className="p-4 h-100">
            <div className="d-flex flex-column align-items-center text-center mb-4">
              <div className="ff-avatar ff-avatar-lg mb-3">KT</div>
              <h3 className="h5 fw-semibold mb-1">{profile.name}</h3>
              <div className="small text-body-secondary mb-2">
                {profile.role}
              </div>
              <span className="ff-badge ff-badge-matcha">
                {profile.department}
              </span>
            </div>

            <div className="border-top pt-3 d-flex flex-column gap-2 small">
              <div className="d-flex justify-content-between">
                <span className="text-body-secondary">Campus</span>
                <span className="fw-medium text-end">{profile.campus}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-body-secondary">Phone</span>
                <span className="fw-medium ff-tabular">{profile.phone}</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="col-12 col-lg-8">
          <Card className="p-4 mb-4">
            <h3 className="h6 fw-semibold mb-3">Account Details</h3>
            <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
              <div className="row g-3">
                <div className="col-12 col-md-6">
                  <label htmlFor="ff-prof-name" className="form-label small fw-medium">
                    Full Name
                  </label>
                  <input
                    id="ff-prof-name"
                    type="text"
                    className="form-control"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, name: e.target.value }))
                    }
                  />
                </div>
                <div className="col-12 col-md-6">
                  <label htmlFor="ff-prof-email" className="form-label small fw-medium">
                    Official Email
                  </label>
                  <input
                    id="ff-prof-email"
                    type="email"
                    className="form-control"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile((p) => ({ ...p, email: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ff-prof-bio" className="form-label small fw-medium">
                  Institutional Responsibilities
                </label>
                <textarea
                  id="ff-prof-bio"
                  rows={3}
                  className="form-control"
                  value={profile.bio}
                  onChange={(e) =>
                    setProfile((p) => ({ ...p, bio: e.target.value }))
                  }
                />
              </div>

              <div className="d-flex justify-content-end">
                <Button type="submit" variant="primary" size="sm">
                  Save Changes
                </Button>
              </div>
            </form>
          </Card>

          <Card className="p-4">
            <h3 className="h6 fw-semibold mb-3">Recent Audit Trail</h3>
            <div className="d-flex flex-column gap-2">
              {RECENT_ACTIVITIES.map((act) => (
                <div
                  key={act.id}
                  className="ff-card-subtle p-3 d-flex justify-content-between align-items-start gap-2"
                >
                  <div>
                    <div className="small fw-medium">{act.title}</div>
                    <div className="small text-body-secondary">{act.detail}</div>
                  </div>
                  <span className="small text-body-secondary flex-shrink-0">
                    {act.time}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
