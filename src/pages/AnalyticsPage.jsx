import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ATTENDANCE_TREND_SERIES,
  DEPARTMENT_PERFORMANCE,
  GRADE_DISTRIBUTION,
} from '../constants/mockData.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import {
  AttendanceAreaChart,
  DepartmentBarChart,
  DistributionDonutChart,
} from '../components/common/Charts.jsx';

const ANALYTICS_INSIGHTS = [
  {
    label: 'Cohort Retention Rate',
    value: '96.4%',
    note: '+1.2% year-over-year',
  },
  {
    label: 'On-Time Grade Submission',
    value: '94.8%',
    note: '11 of 12 departments ahead of cutoff',
  },
  {
    label: 'First-Year Advising Coverage',
    value: '99.1%',
    note: 'Every freshman paired with faculty mentor',
  },
];

export default function AnalyticsPage({ term }) {
  const [windowRange, setWindowRange] = useState('semester');

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="d-flex flex-column gap-4"
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
        <div>
          <h2 className="h4 fw-semibold mb-1">Institutional Analytics</h2>
          <p className="small text-body-secondary mb-0">
            Longitudinal attendance, retention, and grading insights for {term}.
          </p>
        </div>

        <div className="d-flex gap-1">
          {['week', 'month', 'semester'].map((range) => (
            <button
              key={range}
              type="button"
              onClick={() => setWindowRange(range)}
              className={`btn ff-btn ff-btn-sm ${
                windowRange === range ? 'ff-btn-primary' : 'ff-btn-secondary'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-3">
        {ANALYTICS_INSIGHTS.map((metric) => (
          <div className="col-12 col-md-4" key={metric.label}>
            <Card className="p-4 h-100">
              <div className="small text-body-secondary mb-1">
                {metric.label}
              </div>
              <div className="h3 fw-semibold mb-1 ff-tabular">
                {metric.value}
              </div>
              <div className="small text-body-secondary">{metric.note}</div>
            </Card>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-12 col-xl-7">
          <Card className="p-4 h-100">
            <h3 className="h6 fw-semibold mb-1">
              Campus Attendance Velocity
            </h3>
            <p className="small text-body-secondary mb-3">
              Hover or tap any interval marker to inspect verified turnout
            </p>
            <AttendanceAreaChart
              data={ATTENDANCE_TREND_SERIES[windowRange]}
              height={230}
            />
          </Card>
        </div>

        <div className="col-12 col-xl-5">
          <Card className="p-4 h-100">
            <h3 className="h6 fw-semibold mb-1">Grade Distribution</h3>
            <p className="small text-body-secondary mb-4">
              Moderated scores across active examination windows
            </p>
            <DistributionDonutChart segments={GRADE_DISTRIBUTION} />
          </Card>
        </div>
      </div>

      <Card className="p-4">
        <div className="row g-4 align-items-center">
          <div className="col-12 col-lg-5">
            <h3 className="h6 fw-semibold mb-2">
              Departmental Academic Index
            </h3>
            <p className="small text-body-secondary mb-3">
              Weighted blend of verified lecture presence, timely assignment
              completion, and average cohort standing across major schools.
            </p>
            <div className="ff-surface-sand rounded-3 p-3 small">
              Biomedical Engineering leads term participation at{' '}
              <strong className="ff-tabular">98%</strong> attendance.
            </div>
          </div>
          <div className="col-12 col-lg-7">
            <DepartmentBarChart items={DEPARTMENT_PERFORMANCE} />
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
