import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Mail, Search } from 'lucide-react';
import { FACULTY_DIRECTORY } from '../constants/mockData.js';
import { useFilteredSearch } from '../hooks/useFilteredSearch.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';

const SEARCH_FIELDS = ['name', 'title', 'department', 'email'];

export default function FacultyPage() {
  const departments = useMemo(
    () => ['All', ...new Set(FACULTY_DIRECTORY.map((f) => f.department))],
    [],
  );

  const {
    query,
    setQuery,
    filterValue,
    setFilterValue,
    filteredItems,
    resetFilters,
  } = useFilteredSearch(FACULTY_DIRECTORY, SEARCH_FIELDS, 'department');

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="d-flex flex-column gap-4"
    >
      <div>
        <h2 className="h4 fw-semibold mb-1">Faculty Directory</h2>
        <p className="small text-body-secondary mb-0">
          Review instructional workloads, office hours, and thesis advisees.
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
                placeholder="Search faculty member or title..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search faculty"
              />
            </div>
          </div>
          <div className="col-12 col-md-4">
            <select
              className="form-select"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              aria-label="Filter faculty by department"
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
              {filteredItems.length} members
            </span>
          </div>
        </div>
      </Card>

      {filteredItems.length === 0 ? (
        <EmptyState
          title="No faculty members found"
          description="Adjust your department filter or search query."
          onAction={resetFilters}
          icon={GraduationCap}
        />
      ) : (
        <div className="row g-4">
          {filteredItems.map((member) => {
            const initials = member.name
              .replace(/^(Dr\.|Prof\.)\s+/, '')
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2);

            return (
              <div className="col-12 col-md-6 col-xl-4" key={member.id}>
                <Card interactive className="p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="ff-avatar">{initials}</div>
                        <div>
                          <h3 className="h6 fw-semibold mb-0">{member.name}</h3>
                          <span className="small text-body-secondary">
                            {member.department}
                          </span>
                        </div>
                      </div>
                      <span className="ff-badge ff-badge-matcha">
                        {member.status}
                      </span>
                    </div>

                    <p className="small mb-3">{member.title}</p>

                    <div className="ff-card-subtle p-3 mb-3">
                      <div className="small text-body-secondary">
                        Office Hours
                      </div>
                      <div className="small fw-medium ff-tabular">
                        {member.officeHours}
                      </div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between pt-3 border-top small">
                    <span className="text-body-secondary ff-tabular">
                      {member.courses} courses · {member.advisees} advisees
                    </span>
                    <a
                      href={`mailto:${member.email}`}
                      className="text-decoration-none text-reset d-inline-flex align-items-center gap-1"
                    >
                      <Mail size={14} aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
