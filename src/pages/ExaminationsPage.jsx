import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileCheck2, Search } from 'lucide-react';
import { INITIAL_EXAMINATIONS } from '../constants/mockData.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

export default function ExaminationsPage() {
  const [exams, setExams] = useState(INITIAL_EXAMINATIONS);
  const [windowFilter, setWindowFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');

  const filteredExams = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exams.filter((exam) => {
      const matchesWindow =
        windowFilter === 'All' || exam.window === windowFilter;
      const matchesQuery =
        !q ||
        exam.code.toLowerCase().includes(q) ||
        exam.title.toLowerCase().includes(q) ||
        exam.department.toLowerCase().includes(q);
      return matchesWindow && matchesQuery;
    });
  }, [exams, windowFilter, query]);

  const publishResults = (code) => {
    setExams((prev) =>
      prev.map((exam) =>
        exam.code === code
          ? { ...exam, status: 'Published', submitted: exam.total }
          : exam,
      ),
    );
    setToast(`${code} grades moderated and published to student portals`);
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
        <h2 className="h4 fw-semibold mb-1">Examinations &amp; Grading</h2>
        <p className="small text-body-secondary mb-0">
          Coordinate assessment schedules, room allocations, and grade release
          approvals.
        </p>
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
                placeholder="Search exam code, title, or department..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search examinations"
              />
            </div>
          </div>

          <div className="col-12 col-md-7 d-flex flex-wrap gap-2 justify-content-md-end">
            {['All', 'Midterm', 'Final', 'Practical'].map((win) => (
              <button
                key={win}
                type="button"
                onClick={() => setWindowFilter(win)}
                className={`btn ff-btn ff-btn-sm ${
                  windowFilter === win ? 'ff-btn-primary' : 'ff-btn-secondary'
                }`}
              >
                {win}
              </button>
            ))}
          </div>
        </div>

        {filteredExams.length === 0 ? (
          <EmptyState
            title="No examination records found"
            description="Adjust the exam window filter or clear your search query."
            onAction={() => {
              setWindowFilter('All');
              setQuery('');
            }}
            icon={FileCheck2}
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Course</th>
                  <th>Window</th>
                  <th>Date &amp; Venue</th>
                  <th>Scripts Graded</th>
                  <th>Status</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredExams.map((exam) => (
                  <tr key={exam.code}>
                    <td>
                      <div className="fw-medium">
                        {exam.code} — {exam.title}
                      </div>
                      <div className="small text-body-secondary">
                        {exam.department}
                      </div>
                    </td>
                    <td>
                      <span className="ff-badge ff-badge-stone">
                        {exam.window}
                      </span>
                    </td>
                    <td>
                      <div>{exam.date}</div>
                      <div className="small text-body-secondary">{exam.room}</div>
                    </td>
                    <td>
                      <div className="small ff-tabular mb-1">
                        {exam.submitted} / {exam.total}
                      </div>
                      <progress
                        className="ff-progress"
                        value={exam.submitted}
                        max={exam.total}
                      />
                    </td>
                    <td>
                      <span
                        className={`ff-badge ${
                          exam.status === 'Published'
                            ? 'ff-badge-success'
                            : exam.status === 'Grading'
                              ? 'ff-badge-warning'
                              : 'ff-badge-stone'
                        }`}
                      >
                        {exam.status}
                      </span>
                    </td>
                    <td className="text-end">
                      {exam.status !== 'Published' ? (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => publishResults(exam.code)}
                        >
                          Publish Grades
                        </Button>
                      ) : (
                        <span className="small text-body-secondary">
                          Completed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
