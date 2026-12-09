import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, CheckCheck, Search } from 'lucide-react';
import { INITIAL_ATTENDANCE_ROSTER } from '../constants/mockData.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

const STATES = ['Present', 'Late', 'Excused', 'Absent'];

export default function AttendancePage() {
  const [roster, setRoster] = useState(INITIAL_ATTENDANCE_ROSTER);
  const [statusFilter, setStatusFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');

  const filteredRoster = useMemo(() => {
    const q = query.trim().toLowerCase();
    return roster.filter((row) => {
      const matchesStatus =
        statusFilter === 'All' || row.state === statusFilter;
      const matchesQuery =
        !q ||
        row.name.toLowerCase().includes(q) ||
        row.course.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [roster, statusFilter, query]);

  const presentCount = roster.filter(
    (r) => r.state === 'Present' || r.state === 'Late',
  ).length;
  const presencePct = Math.round((presentCount / roster.length) * 100);

  const updateRowState = (id, nextState) => {
    setRoster((prev) =>
      prev.map((item) => (item.id === id ? { ...item, state: nextState } : item)),
    );
  };

  const markAllPresent = () => {
    setRoster((prev) => prev.map((item) => ({ ...item, state: 'Present' })));
    setToast('All scheduled students marked Present');
  };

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
          <h2 className="h4 fw-semibold mb-1">Daily Attendance Roll</h2>
          <p className="small text-body-secondary mb-0">
            Synchronize lecture presence and excused absences in real time.
          </p>
        </div>
        <Button variant="primary" size="sm" onClick={markAllPresent}>
          <CheckCheck size={15} aria-hidden="true" />
          Mark All Present
        </Button>
      </div>

      <div className="row g-3">
        <div className="col-12 col-md-4">
          <Card className="p-4">
            <div className="small text-body-secondary mb-1">
              Session Attendance Rate
            </div>
            <div className="h3 fw-semibold mb-2 ff-tabular">{presencePct}%</div>
            <progress
              className="ff-progress"
              value={presencePct}
              max={100}
              aria-label="Session attendance percentage"
            />
          </Card>
        </div>
        <div className="col-12 col-md-4">
          <Card className="p-4">
            <div className="small text-body-secondary mb-1">
              Verified Present
            </div>
            <div className="h3 fw-semibold mb-1 ff-tabular">
              {presentCount} / {roster.length}
            </div>
            <span className="small text-body-secondary">
              Updated across 4 active lecture halls
            </span>
          </Card>
        </div>
        <div className="col-12 col-md-4">
          <Card className="p-4">
            <div className="small text-body-secondary mb-1">
              Flagged Absences
            </div>
            <div className="h3 fw-semibold mb-1 ff-tabular">
              {roster.filter((r) => r.state === 'Absent').length}
            </div>
            <span className="small text-body-secondary">
              Zero unexcused alerts outstanding
            </span>
          </Card>
        </div>
      </div>

      <Card className="p-3 p-md-4">
        <div className="row g-3 align-items-center mb-4">
          <div className="col-12 col-md-5">
            <div className="position-relative">
              <Search
                size={15}
                className="position-absolute top-50 translate-middle-y ms-3 text-body-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                className="form-control ps-5"
                placeholder="Filter by student or course code..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search attendance roster"
              />
            </div>
          </div>
          <div className="col-12 col-md-7 d-flex flex-wrap gap-2 justify-content-md-end">
            {['All', ...STATES].map((state) => (
              <button
                key={state}
                type="button"
                onClick={() => setStatusFilter(state)}
                className={`btn ff-btn ff-btn-sm ${
                  statusFilter === state ? 'ff-btn-primary' : 'ff-btn-secondary'
                }`}
              >
                {state}
              </button>
            ))}
          </div>
        </div>

        {filteredRoster.length === 0 ? (
          <EmptyState
            title="No attendance entries in this view"
            description="Try switching the status filter back to All or clearing your search query."
            onAction={() => {
              setStatusFilter('All');
              setQuery('');
            }}
            icon={CalendarCheck}
          />
        ) : (
          <div className="d-flex flex-column gap-2">
            {filteredRoster.map((row) => (
              <div
                key={row.id}
                className="ff-card-subtle p-3 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3"
              >
                <div>
                  <div className="fw-medium">
                    {row.name}{' '}
                    <span className="small text-body-secondary ff-tabular ms-1">
                      ({row.id})
                    </span>
                  </div>
                  <div className="small text-body-secondary">
                    {row.course} · {row.time}
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-1">
                  {STATES.map((state) => (
                    <button
                      key={state}
                      type="button"
                      onClick={() => updateRowState(row.id, state)}
                      className={`btn ff-btn ff-btn-sm ${
                        row.state === state
                          ? 'ff-btn-primary'
                          : 'ff-btn-secondary'
                      }`}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
