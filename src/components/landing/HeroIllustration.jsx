import { motion } from 'framer-motion';
import { CalendarCheck, Check, FileCheck2, Users } from 'lucide-react';
import { scaleIn } from '../../animations/motionVariants.js';

export function HeroIllustration() {
  return (
    <motion.div
      variants={scaleIn}
      initial="hidden"
      animate="visible"
      className="position-relative"
    >
      <div className="ff-card p-3 p-md-4 shadow-lg">
        <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
          <div>
            <div className="small text-body-secondary">Fall 2026 Overview</div>
            <div className="fw-semibold">University Operations</div>
          </div>
          <span className="ff-badge ff-badge-matcha ff-tabular">
            97.1% Live Attendance
          </span>
        </div>

        <div className="ff-card-subtle p-3 mb-3">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span className="small fw-medium">Weekly Campus Presence</span>
            <span className="small text-body-secondary ff-tabular">+1.4%</span>
          </div>
          <svg
            viewBox="0 0 340 96"
            className="w-100 d-block"
            role="img"
            aria-label="Weekly attendance presence illustration"
          >
            <defs>
              <linearGradient id="heroCurveFill" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--ff-accent)"
                  stopOpacity="0.26"
                />
                <stop
                  offset="100%"
                  stopColor="var(--ff-accent)"
                  stopOpacity="0.01"
                />
              </linearGradient>
            </defs>
            <line
              x1="8"
              y1="24"
              x2="332"
              y2="24"
              stroke="var(--ff-border)"
              strokeDasharray="3 4"
            />
            <line
              x1="8"
              y1="56"
              x2="332"
              y2="56"
              stroke="var(--ff-border)"
              strokeDasharray="3 4"
            />
            <path
              d="M 12 68 C 52 54, 72 48, 108 42 C 144 36, 168 50, 206 30 C 244 12, 286 24, 328 18 L 328 84 L 12 84 Z"
              fill="url(#heroCurveFill)"
            />
            <path
              d="M 12 68 C 52 54, 72 48, 108 42 C 144 36, 168 50, 206 30 C 244 12, 286 24, 328 18"
              fill="none"
              stroke="var(--ff-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle
              cx="328"
              cy="18"
              r="5"
              fill="var(--ff-surface)"
              stroke="var(--ff-accent)"
              strokeWidth="2.5"
            />
          </svg>
        </div>

        <div className="row g-2 mb-3">
          <div className="col-6">
            <div className="ff-card-subtle p-3 h-100">
              <div className="d-flex align-items-center gap-2 text-body-secondary small mb-1">
                <Users size={14} aria-hidden="true" />
                <span>Cohort Enrolled</span>
              </div>
              <div className="h5 fw-semibold mb-0 ff-tabular">15,284</div>
              <div className="small text-body-secondary">12 departments</div>
            </div>
          </div>
          <div className="col-6">
            <div className="ff-card-subtle p-3 h-100">
              <div className="d-flex align-items-center gap-2 text-body-secondary small mb-1">
                <FileCheck2 size={14} aria-hidden="true" />
                <span>Exam Grading</span>
              </div>
              <div className="h5 fw-semibold mb-0 ff-tabular">92%</div>
              <div className="small text-body-secondary">Moderation active</div>
            </div>
          </div>
        </div>

        <div className="ff-surface-sand rounded-3 p-3 d-flex align-items-center justify-content-between gap-2">
          <div className="d-flex align-items-center gap-2">
            <div className="ff-icon-badge">
              <CalendarCheck size={17} aria-hidden="true" />
            </div>
            <div>
              <div className="small fw-semibold">
                CS-304 Systems Architecture
              </div>
              <div className="small text-body-secondary ff-tabular">
                142 / 145 students checked in
              </div>
            </div>
          </div>
          <span className="ff-badge ff-badge-success">
            <Check size={12} aria-hidden="true" />
            Synced
          </span>
        </div>
      </div>
    </motion.div>
  );
}
