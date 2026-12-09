import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Megaphone,
  UserPlus,
} from 'lucide-react';
import {
  ANNOUNCEMENTS,
  ATTENDANCE_TREND_SERIES,
  CALENDAR_EVENTS,
  DASHBOARD_KPIS,
  DEPARTMENT_PERFORMANCE,
  INITIAL_ATTENDANCE_ROSTER,
  INITIAL_COURSES,
  INITIAL_EXAMINATIONS,
  INITIAL_STUDENTS,
  FACULTY_DIRECTORY,
  RECENT_ACTIVITIES,
} from '../../constants/mockData.js';
import { SIDEBAR_PRIMARY_NAV } from '../../constants/navigation.js';
import { slideUp, defaultViewport } from '../../animations/motionVariants.js';
import { IconMapper } from '../common/IconMapper.jsx';
import { Button } from '../common/Button.jsx';
import { AttendanceAreaChart, DepartmentBarChart } from '../common/Charts.jsx';

const PREVIEW_SIDEBAR_ITEMS = [
  ...SIDEBAR_PRIMARY_NAV.filter((item) => item.label !== 'Analytics'),
  { label: 'Settings', path: '/settings', icon: 'Settings' },
];

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [chartRange, setChartRange] = useState('month');

  return (
    <section
      id="dashboard"
      className="ff-section ff-section-pad ff-surface-secondary"
    >
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row justify-content-between align-items-end g-3 mb-5"
        >
          <div className="col-12 col-lg-7">
            <h2 className="ff-section-title mb-3">
              Inside the FocusFlow academic command center.
            </h2>
            <p className="ff-lead-copy mb-0">
              Switch views in the interactive workspace preview below—from daily
              attendance rolls and student cohorts to examination moderation.
            </p>
          </div>
          <div className="col-12 col-lg-auto">
            <Button variant="primary" to="/dashboard">
              Open Full Workspace
              <ArrowUpRight size={16} aria-hidden="true" />
            </Button>
          </div>
        </motion.div>

        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="ff-erp-frame"
        >
          {/* Window Chrome */}
          <div className="ff-erp-chrome d-flex align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center gap-2">
              <span className="ff-window-dot is-matcha" />
              <span className="ff-window-dot" />
              <span className="ff-window-dot" />
              <span className="small fw-medium ms-2">
                FocusFlow ERP — Fall 2026
              </span>
            </div>
            <span className="ff-badge ff-badge-stone d-none d-sm-inline-flex">
              Interactive Preview
            </span>
          </div>

          <div className="row g-0">
            {/* Preview Sidebar */}
            <div className="col-12 col-lg-3 border-end p-3 ff-surface-primary">
              <div className="d-flex flex-row flex-lg-column gap-1 overflow-auto pb-2 pb-lg-0">
                {PREVIEW_SIDEBAR_ITEMS.map((item) => {
                  const isActive = activeTab === item.label;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => setActiveTab(item.label)}
                      className={`ff-sidebar-link flex-shrink-0 ff-preview-nav-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                    >
                      <IconMapper
                        name={item.icon}
                        size={16}
                        className="ff-sidebar-icon"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="d-none d-lg-block mt-4 pt-3 border-top">
                <div className="small fw-semibold mb-2">Quick Actions</div>
                <div className="d-flex flex-column gap-2">
                  <Button variant="secondary" size="sm" to="/students">
                    <UserPlus size={14} aria-hidden="true" />
                    Enroll Student
                  </Button>
                  <Button variant="secondary" size="sm" to="/attendance">
                    <CheckCircle2 size={14} aria-hidden="true" />
                    Take Attendance
                  </Button>
                </div>
              </div>
            </div>

            {/* Preview Main Area */}
            <div className="col-12 col-lg-9 p-3 p-md-4">
              {activeTab === 'Dashboard' && (
                <div className="d-flex flex-column gap-4">
                  <div className="row g-3">
                    {DASHBOARD_KPIS.map((kpi) => (
                      <div className="col-6 col-xl-3" key={kpi.id}>
                        <div className="ff-card-subtle p-3 h-100">
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="small text-body-secondary">
                              {kpi.label}
                            </span>
                            <IconMapper
                              name={kpi.icon}
                              size={15}
                              className="text-body-secondary"
                            />
                          </div>
                          <div className="h4 fw-semibold mb-1 ff-tabular">
                            {kpi.value}
                          </div>
                          <div className="small text-body-secondary">
                            <span className="text-success fw-medium">
                              {kpi.delta}
                            </span>{' '}
                            · {kpi.note}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-xl-7">
                      <div className="ff-card-subtle p-3 h-100">
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                          <div>
                            <h3 className="h6 fw-semibold mb-0">
                              Attendance &amp; Presence Trend
                            </h3>
                            <span className="small text-body-secondary">
                              Live cohort roll across 12 schools
                            </span>
                          </div>
                          <div className="btn-group btn-group-sm">
                            {['week', 'month', 'semester'].map((range) => (
                              <button
                                key={range}
                                type="button"
                                onClick={() => setChartRange(range)}
                                className={`btn ff-btn ff-btn-sm ${
                                  chartRange === range
                                    ? 'ff-btn-primary'
                                    : 'ff-btn-secondary'
                                }`}
                              >
                                {range.charAt(0).toUpperCase() + range.slice(1)}
                              </button>
                            ))}
                          </div>
                        </div>
                        <AttendanceAreaChart
                          data={ATTENDANCE_TREND_SERIES[chartRange]}
                          height={176}
                        />
                      </div>
                    </div>

                    <div className="col-12 col-xl-5">
                      <div className="ff-card-subtle p-3 h-100">
                        <h3 className="h6 fw-semibold mb-1">
                          Department Performance
                        </h3>
                        <p className="small text-body-secondary mb-3">
                          Academic index &amp; daily participation
                        </p>
                        <DepartmentBarChart items={DEPARTMENT_PERFORMANCE} />
                      </div>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-12 col-xl-7">
                      <div className="ff-card-subtle p-3 h-100">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <h3 className="h6 fw-semibold mb-0">
                            Student Overview
                          </h3>
                          <Button variant="ghost" size="sm" to="/students">
                            View all
                          </Button>
                        </div>
                        <div className="table-responsive">
                          <table className="table table-sm align-middle">
                            <thead>
                              <tr>
                                <th>Student</th>
                                <th>Department</th>
                                <th>Attendance</th>
                                <th>Standing</th>
                              </tr>
                            </thead>
                            <tbody>
                              {INITIAL_STUDENTS.slice(0, 4).map((student) => (
                                <tr key={student.id}>
                                  <td>
                                    <div className="fw-medium">
                                      {student.name}
                                    </div>
                                    <div className="small text-body-secondary ff-tabular">
                                      {student.id}
                                    </div>
                                  </td>
                                  <td>{student.department}</td>
                                  <td className="ff-tabular">
                                    {student.attendance}%
                                  </td>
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
                      </div>
                    </div>

                    <div className="col-12 col-xl-5">
                      <div className="ff-card-subtle p-3 h-100">
                        <h3 className="h6 fw-semibold mb-3">
                          Recent Activities &amp; Calendar
                        </h3>
                        <div className="d-flex flex-column gap-2 mb-3">
                          {RECENT_ACTIVITIES.slice(0, 3).map((act) => (
                            <div
                              key={act.id}
                              className="d-flex align-items-start justify-content-between gap-2 pb-2 border-bottom"
                            >
                              <div>
                                <div className="small fw-medium">
                                  {act.title}
                                </div>
                                <div className="small text-body-secondary">
                                  {act.detail}
                                </div>
                              </div>
                              <span className="small text-body-secondary flex-shrink-0">
                                {act.time}
                              </span>
                            </div>
                          ))}
                        </div>
                        <div className="d-flex align-items-center justify-content-between p-2 rounded-3 ff-surface-sand">
                          <div className="d-flex align-items-center gap-2 small">
                            <Calendar size={15} aria-hidden="true" />
                            <span className="fw-medium">
                              {CALENDAR_EVENTS[0].title}
                            </span>
                          </div>
                          <span className="small text-body-secondary ff-tabular">
                            Dec {CALENDAR_EVENTS[0].day}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'Students' && (
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h3 className="h6 fw-semibold mb-0">
                        Student Directory Preview
                      </h3>
                      <span className="small text-body-secondary">
                        Verified Fall 2026 cohorts
                      </span>
                    </div>
                    <Button variant="primary" size="sm" to="/students">
                      Manage Students
                    </Button>
                  </div>
                  <div className="table-responsive">
                    <table className="table align-middle">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Name</th>
                          <th>Department</th>
                          <th>GPA</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {INITIAL_STUDENTS.slice(0, 5).map((s) => (
                          <tr key={s.id}>
                            <td className="ff-tabular text-body-secondary">
                              {s.id}
                            </td>
                            <td className="fw-medium">{s.name}</td>
                            <td>{s.department}</td>
                            <td className="ff-tabular">{s.gpa}</td>
                            <td>
                              <span className="ff-badge ff-badge-matcha">
                                {s.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'Attendance' && (
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <h3 className="h6 fw-semibold mb-0">
                        Today&apos;s Attendance Roll
                      </h3>
                      <span className="small text-body-secondary">
                        Morning &amp; midday lecture check-ins
                      </span>
                    </div>
                    <Button variant="primary" size="sm" to="/attendance">
                      Open Attendance
                    </Button>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {INITIAL_ATTENDANCE_ROSTER.slice(0, 5).map((row) => (
                      <div
                        key={row.id}
                        className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-2"
                      >
                        <div>
                          <div className="fw-medium small">{row.name}</div>
                          <div className="small text-body-secondary">
                            {row.course} · {row.time}
                          </div>
                        </div>
                        <span className="ff-badge ff-badge-matcha">
                          {row.state}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Faculty' && (
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h3 className="h6 fw-semibold mb-0">
                      Faculty Workload &amp; Office Hours
                    </h3>
                    <Button variant="primary" size="sm" to="/faculty">
                      Open Directory
                    </Button>
                  </div>
                  <div className="row g-3">
                    {FACULTY_DIRECTORY.slice(0, 4).map((fac) => (
                      <div className="col-12 col-md-6" key={fac.id}>
                        <div className="ff-card-subtle p-3 h-100">
                          <div className="fw-semibold small">{fac.name}</div>
                          <div className="small text-body-secondary mb-2">
                            {fac.title}
                          </div>
                          <div className="d-flex justify-content-between small">
                            <span>{fac.department}</span>
                            <span className="ff-tabular">
                              {fac.courses} courses
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Courses' && (
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h3 className="h6 fw-semibold mb-0">
                      Active Course Sections
                    </h3>
                    <Button variant="primary" size="sm" to="/courses">
                      Explore Courses
                    </Button>
                  </div>
                  <div className="d-flex flex-column gap-3">
                    {INITIAL_COURSES.slice(0, 4).map((course) => (
                      <div key={course.code} className="ff-card-subtle p-3">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="small fw-semibold">
                            {course.code} — {course.title}
                          </span>
                          <span className="small text-body-secondary ff-tabular">
                            {course.enrolled}/{course.capacity}
                          </span>
                        </div>
                        <progress
                          className="ff-progress"
                          value={course.enrolled}
                          max={course.capacity}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Examinations' && (
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <h3 className="h6 fw-semibold mb-0">
                      Examination Moderation Pipeline
                    </h3>
                    <Button variant="primary" size="sm" to="/examinations">
                      Open Examinations
                    </Button>
                  </div>
                  <div className="d-flex flex-column gap-2">
                    {INITIAL_EXAMINATIONS.map((exam) => (
                      <div
                        key={exam.code}
                        className="ff-card-subtle p-3 d-flex align-items-center justify-content-between gap-2"
                      >
                        <div className="d-flex align-items-center gap-2">
                          <FileCheck2 size={16} aria-hidden="true" />
                          <div>
                            <div className="small fw-semibold">
                              {exam.code} · {exam.title}
                            </div>
                            <div className="small text-body-secondary">
                              {exam.date} · {exam.room}
                            </div>
                          </div>
                        </div>
                        <span className="ff-badge ff-badge-matcha">
                          {exam.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'Settings' && (
                <div className="row g-3">
                  <div className="col-12 col-md-6">
                    <div className="ff-card-subtle p-3 h-100">
                      <div className="d-flex align-items-center gap-2 mb-2">
                        <Megaphone size={16} aria-hidden="true" />
                        <h3 className="h6 fw-semibold mb-0">Announcements</h3>
                      </div>
                      {ANNOUNCEMENTS.map((item) => (
                        <div key={item.id} className="mb-2 pb-2 border-bottom">
                          <div className="small fw-medium">{item.title}</div>
                          <div className="small text-body-secondary">
                            {item.audience} · {item.date}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-12 col-md-6">
                    <div className="ff-card-subtle p-3 h-100 d-flex flex-column justify-content-between">
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Clock size={16} aria-hidden="true" />
                          <h3 className="h6 fw-semibold mb-0">
                            Term Governance
                          </h3>
                        </div>
                        <p className="small text-body-secondary">
                          Configure grading scales, automatic waitlist rules,
                          attendance cutoff thresholds, and digital transcript
                          signatures.
                        </p>
                      </div>
                      <Button variant="primary" size="sm" to="/settings">
                        Configure Settings
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
