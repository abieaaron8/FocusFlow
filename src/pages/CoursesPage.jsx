import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search } from 'lucide-react';
import { INITIAL_COURSES } from '../constants/mockData.js';
import { useFilteredSearch } from '../hooks/useFilteredSearch.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

const SEARCH_FIELDS = ['code', 'title', 'instructor', 'department'];

export default function CoursesPage() {
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [toast, setToast] = useState('');

  const departments = useMemo(
    () => ['All', ...new Set(courses.map((c) => c.department))],
    [courses],
  );

  const {
    query,
    setQuery,
    filterValue,
    setFilterValue,
    filteredItems,
    resetFilters,
  } = useFilteredSearch(courses, SEARCH_FIELDS, 'department');

  const toggleRegistration = (code) => {
    setCourses((prev) =>
      prev.map((course) => {
        if (course.code !== code) return course;
        const nextOpen = !course.open;
        setToast(
          `${course.code} registration ${nextOpen ? 'opened' : 'closed'}`,
        );
        return { ...course, open: nextOpen };
      }),
    );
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
        <h2 className="h4 fw-semibold mb-1">Courses &amp; Timetable</h2>
        <p className="small text-body-secondary mb-0">
          Monitor enrollment capacities, room allocations, and registration
          windows.
        </p>
      </div>

      <Card className="p-3 p-md-4">
        <div className="row g-3 align-items-center">
          <div className="col-12 col-md-6">
            <div className="position-relative">
              <Search
                size={15}
                className="position-absolute top-50 translate-middle-y ms-3 text-body-secondary"
                aria-hidden="true"
              />
              <input
                type="search"
                className="form-control ps-5"
                placeholder="Search course code, title, or instructor..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search courses"
              />
            </div>
          </div>
          <div className="col-12 col-md-4">
            <select
              className="form-select"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              aria-label="Filter courses by department"
            >
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept === 'All' ? 'All Departments' : dept}
                </option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-2 text-md-end">
            <span className="small text-body-secondary ff-tabular">
              {filteredItems.length} courses
            </span>
          </div>
        </div>
      </Card>

      {filteredItems.length === 0 ? (
        <EmptyState
          title="No courses match your filters"
          description="Try another department filter or clear your search term."
          onAction={resetFilters}
          icon={BookOpen}
        />
      ) : (
        <div className="row g-4">
          {filteredItems.map((course) => (
            <div className="col-12 col-md-6 col-xl-4" key={course.code}>
              <Card interactive className="p-4 h-100 d-flex flex-column justify-content-between">
                <div>
                  <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                    <span className="ff-badge ff-badge-stone ff-tabular">
                      {course.code} · {course.credits} cr
                    </span>
                    <span
                      className={`ff-badge ${
                        course.open ? 'ff-badge-matcha' : 'ff-badge-warning'
                      }`}
                    >
                      {course.open ? 'Open' : 'Waitlist'}
                    </span>
                  </div>

                  <h3 className="h6 fw-semibold mb-1">{course.title}</h3>
                  <p className="small text-body-secondary mb-3">
                    {course.instructor} · {course.department}
                  </p>

                  <div className="ff-card-subtle p-3 mb-3">
                    <div className="small fw-medium">{course.schedule}</div>
                    <div className="small text-body-secondary">
                      Room: {course.room}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between small mb-1">
                    <span className="text-body-secondary">Seat Capacity</span>
                    <span className="fw-medium ff-tabular">
                      {course.enrolled} / {course.capacity}
                    </span>
                  </div>
                  <progress
                    className="ff-progress mb-3"
                    value={course.enrolled}
                    max={course.capacity}
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-100"
                    onClick={() => toggleRegistration(course.code)}
                  >
                    {course.open ? 'Pause Registration' : 'Reopen Seats'}
                  </Button>
                </div>
              </Card>
            </div>
          ))}
        </div>
      )}

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
