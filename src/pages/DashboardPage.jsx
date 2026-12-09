import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  FileCheck2,
  Megaphone,
  RefreshCw,
  UserPlus,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  ATTENDANCE_TREND_SERIES,
  CALENDAR_EVENTS,
  DASHBOARD_KPIS,
  DEPARTMENT_PERFORMANCE,
  GRADE_DISTRIBUTION,
  INITIAL_ATTENDANCE_ROSTER,
  INITIAL_STUDENTS,
  RECENT_ACTIVITIES,
} from '../constants/mockData.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { IconMapper } from '../components/common/IconMapper.jsx';
import {
  AttendanceAreaChart,
  DepartmentBarChart,
  DistributionDonutChart,
} from '../components/common/Charts.jsx';
import { PageSkeleton } from '../components/common/LoadingSkeleton.jsx';

export default function DashboardPage({ term }) {
  const [range, setRange] = useState('month');
  const [isSyncing, setIsSyncing] = useState(false);

  const simulateTermSync = () => {
    setIsSyncing(true);
    window.setTimeout(() => setIsSyncing(false), 650);
  };

  if (isSyncing) {
    return <PageSkeleton />;
  }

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
          <h2 className="h4 fw-semibold mb-1">Academic Overview</h2>
          <p className="small text-body-secondary mb-0">
            Real-time institutional telemetry for {term} across 12 academic
            departments.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={simulateTermSync}>
            <RefreshCw size={14} aria-hidden="true" />
            Sync Snapshot
          </Button>
          <Button variant="primary" size="sm" to="/students">
            <UserPlus size={14} aria-hidden="true" />
            Enroll Student
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="row g-3">
        {DASHBOARD_KPIS.map((kpi) => (
          <div className="col-12 col-sm-6 col-xl-3" key={kpi.id}>
            <Card className="p-4 h-100">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="small text-body-secondary fw-medium">
                  {kpi.label}
                </span>
                <div className="ff-icon-badge">
                  <IconMapper name={kpi.icon} size={17} />
                </div>
              </div>
              <div className="h3 fw-semibold mb-1 ff-tabular">{kpi.value}</div>
              <div className="small text-body-secondary">
                <span className="text-success fw-medium">{kpi.delta}</span> ·{' '}
                {kpi.note}
              </div>
            </Card>
          </div>
        ))}
      </div>

      {/* Charts + Today's Attendance */}
      <div className="row g-4">
        <div className="col-12 col-xl-8">
          <Card className="p-4 h-100">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <div>
                <h3 className="h6 fw-semibold mb-1">
                  Cohort Attendance Trajectory
                </h3>
                <p className="small text-body-secondary mb-0">
                  Daily verified lecture &amp; seminar check-ins
                </p>
              </div>
              <div className="d-flex gap-1">
                {['week', 'month', 'semester'].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setRange(item)}
                    className={`btn ff-btn ff-btn-sm ${
                      range === item ? 'ff-btn-primary' : 'ff-btn-secondary'
                    }`}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <AttendanceAreaChart
              data={ATTENDANCE_TREND_SERIES[range]}
              height={220}
            />
          </Card>
        </div>

        <div className="col-12 col-xl-4">
          <Card className="p-4 h-100 d-flex flex-column justify-content-between">
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h3 className="h6 fw-semibold mb-0">Today&apos;s Attendance</h3>
                <Button variant="ghost" size="sm" to="/attendance">
                  Open roll
                </Button>
              </div>
              <div className="d-flex flex-column gap-2">
                {INITIAL_ATTENDANCE_ROSTER.slice(0, 4).map((entry) => (
                  <div
                    key={entry.id}
                    className="ff-card-subtle p-2 px-3 d-flex align-items-center justify-content-between gap-2"
                  >
                    <div className="text-truncate">
                      <div className="small fw-medium text-truncate">
                        {entry.name}
                      </div>
                      <div className="small text-body-secondary text-truncate">
                        {entry.course}
                      </div>
                    </div>
                    <span className="ff-badge ff-badge-matcha flex-shrink-0">
                      {entry.state}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="ff-surface-sand rounded-3 p-3 mt-3">
              <div className="small fw-medium mb-2">Quick Actions</div>
              <div className="d-flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" to="/attendance">
                  <CheckCircle2 size={14} aria-hidden="true" />
                  Mark Roll
                </Button>
                <Button variant="secondary" size="sm" to="/examinations">
                  <FileCheck2 size={14} aria-hidden="true" />
                  Grade Exams
                </Button>
                <Button variant="secondary" size="sm" to="/courses">
                  <BookOpen size={14} aria-hidden="true" />
                  Courses
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Student Overview + Performance */}
      <div className="row g-4">
        <div className="col-12 col-xl-7">
          <Card className="p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h3 className="h6 fw-semibold mb-0">Student Overview</h3>
                <span className="small text-body-secondary">
                  Featured cohort records
                </span>
              </div>
              <Button variant="secondary" size="sm" to="/students">
                All Students
              </Button>
            </div>
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Student</th>
                    <th>Department</th>
                    <th>GPA</th>
                    <th>Attendance</th>
                    <th>Standing</th>
                  </tr>
                </thead>
                <tbody>
                  {INITIAL_STUDENTS.slice(0, 5).map((student) => (
                    <tr key={student.id}>
                      <td>
                        <div className="fw-medium">{student.name}</div>
                        <div className="small text-body-secondary ff-tabular">
                          {student.id}
                        </div>
                      </td>
                      <td>{student.department}</td>
                      <td className="ff-tabular">{student.gpa}</td>
                      <td className="ff-tabular">{student.attendance}%</td>
                      <td>
                        <span className="ff-badge ff-badge-matcha">
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <div className="col-12 col-xl-5">
          <div className="d-flex flex-column gap-4 h-100">
            <Card className="p-4">
              <h3 className="h6 fw-semibold mb-3">Performance by School</h3>
              <DepartmentBarChart items={DEPARTMENT_PERFORMANCE} />
            </Card>

            <Card className="p-4">
              <h3 className="h6 fw-semibold mb-3">Term Grade Distribution</h3>
              <DistributionDonutChart segments={GRADE_DISTRIBUTION} />
            </Card>
          </div>
        </div>
      </div>

      {/* Recent Activities + Announcements + Calendar */}
      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <Card className="p-4 h-100">
            <h3 className="h6 fw-semibold mb-3">Recent Activities</h3>
            <div className="d-flex flex-column gap-3">
              {RECENT_ACTIVITIES.map((act) => (
                <div key={act.id} className="pb-3 border-bottom">
                  <div className="d-flex justify-content-between gap-2 mb-1">
                    <span className="small fw-medium">{act.title}</span>
                    <span className="small text-body-secondary flex-shrink-0">
                      {act.time}
                    </span>
                  </div>
                  <div className="small text-body-secondary">{act.detail}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-12 col-lg-4">
          <Card className="p-4 h-100">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Megaphone size={17} aria-hidden="true" />
              <h3 className="h6 fw-semibold mb-0">Announcements</h3>
            </div>
            <div className="d-flex flex-column gap-3">
              {ANNOUNCEMENTS.map((ann) => (
                <div key={ann.id} className="ff-card-subtle p-3">
                  <div className="d-flex justify-content-between align-items-baseline mb-1">
                    <span className="ff-badge ff-badge-stone">
                      {ann.audience}
                    </span>
                    <span className="small text-body-secondary">{ann.date}</span>
                  </div>
                  <div className="small fw-semibold mb-1">{ann.title}</div>
                  <div className="small text-body-secondary">{ann.summary}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="col-12 col-lg-4">
          <Card className="p-4 h-100">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Calendar size={17} aria-hidden="true" />
              <h3 className="h6 fw-semibold mb-0">Academic Calendar</h3>
            </div>
            <div className="d-flex flex-column gap-2">
              {CALENDAR_EVENTS.map((ev) => (
                <div
                  key={ev.title}
                  className="ff-card-subtle p-3 d-flex align-items-center gap-3"
                >
                  <div className="ff-surface-sand rounded-3 px-3 py-2 text-center flex-shrink-0">
                    <div className="fw-semibold ff-tabular">{ev.day}</div>
                    <div className="small text-body-secondary">{ev.weekday}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="small fw-semibold text-truncate">
                      {ev.title}
                    </div>
                    <div className="small text-body-secondary">
                      {ev.time} · {ev.room}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
