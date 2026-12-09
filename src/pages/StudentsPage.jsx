import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, UserPlus } from 'lucide-react';
import { INITIAL_STUDENTS } from '../constants/mockData.js';
import { useFilteredSearch } from '../hooks/useFilteredSearch.js';
import { useDisclosure } from '../hooks/useDisclosure.js';
import { pageTransition } from '../animations/motionVariants.js';
import { Card } from '../components/common/Card.jsx';
import { Button } from '../components/common/Button.jsx';
import { Modal } from '../components/common/Modal.jsx';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { TableSkeleton } from '../components/common/LoadingSkeleton.jsx';
import { ToastBanner } from '../components/common/ToastBanner.jsx';

const SEARCH_FIELDS = ['name', 'id', 'email', 'department'];

export default function StudentsPage() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isLoadingDemo, setIsLoadingDemo] = useState(false);
  const [toast, setToast] = useState('');
  const addModal = useDisclosure(false);

  const [newStudent, setNewStudent] = useState({
    name: '',
    email: '',
    department: 'Computer Science',
    year: 'Year 1',
  });

  const departments = useMemo(
    () => ['All', ...new Set(students.map((s) => s.department))],
    [students],
  );

  const {
    query,
    setQuery,
    filterValue,
    setFilterValue,
    filteredItems,
    resetFilters,
  } = useFilteredSearch(students, SEARCH_FIELDS, 'department');

  const handleAddStudent = (event) => {
    event.preventDefault();
    const idNum = 1320 + students.length * 7;
    const created = {
      id: `FF-2026-${idNum}`,
      name: newStudent.name,
      email: newStudent.email,
      department: newStudent.department,
      year: newStudent.year,
      gpa: '3.75',
      attendance: 96,
      status: 'Active',
      advisor: 'Prof. Kenji Sato',
    };
    setStudents((prev) => [created, ...prev]);
    setNewStudent({
      name: '',
      email: '',
      department: 'Computer Science',
      year: 'Year 1',
    });
    addModal.close();
    setToast(`Enrolled ${created.name} (${created.id})`);
  };

  const triggerSkeletonPreview = () => {
    setIsLoadingDemo(true);
    window.setTimeout(() => setIsLoadingDemo(false), 600);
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
          <h2 className="h4 fw-semibold mb-1">Student Directory</h2>
          <p className="small text-body-secondary mb-0">
            Search verified enrollment records, GPA standing, and academic
            advisors.
          </p>
        </div>
        <div className="d-flex flex-wrap gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={triggerSkeletonPreview}
          >
            Refresh Records
          </Button>
          <Button variant="primary" size="sm" onClick={addModal.open}>
            <Plus size={15} aria-hidden="true" />
            Add Student
          </Button>
        </div>
      </div>

      <Card className="p-3 p-md-4">
        <div className="row g-3 align-items-center mb-4">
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
                placeholder="Search by name, student ID, or email..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search students"
              />
            </div>
          </div>

          <div className="col-12 col-md-4">
            <select
              className="form-select"
              value={filterValue}
              onChange={(e) => setFilterValue(e.target.value)}
              aria-label="Filter by department"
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
              {filteredItems.length} shown
            </span>
          </div>
        </div>

        {isLoadingDemo ? (
          <TableSkeleton rows={5} />
        ) : filteredItems.length === 0 ? (
          <EmptyState
            title="No students match your filters"
            description="Clear the search term or switch departments to inspect the full student roster."
            onAction={resetFilters}
            icon={UserPlus}
          />
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead>
                <tr>
                  <th>Student ID</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Cohort</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Status</th>
                  <th className="text-end">Record</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((student) => (
                  <tr key={student.id}>
                    <td className="ff-tabular text-body-secondary">
                      {student.id}
                    </td>
                    <td>
                      <div className="fw-medium">{student.name}</div>
                      <div className="small text-body-secondary">
                        {student.email}
                      </div>
                    </td>
                    <td>{student.department}</td>
                    <td>{student.year}</td>
                    <td className="ff-tabular fw-medium">{student.gpa}</td>
                    <td className="ff-tabular">{student.attendance}%</td>
                    <td>
                      <span
                        className={`ff-badge ${
                          student.status === 'Review'
                            ? 'ff-badge-warning'
                            : 'ff-badge-matcha'
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="text-end">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setSelectedStudent(student)}
                      >
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      <Modal
        isOpen={addModal.isOpen}
        onClose={addModal.close}
        title="Enroll New Student"
        subtitle="Create a verified student record for the active academic term."
      >
        <form onSubmit={handleAddStudent} className="d-flex flex-column gap-3">
          <div>
            <label htmlFor="ff-stu-name" className="form-label small fw-medium">
              Full Name
            </label>
            <input
              id="ff-stu-name"
              type="text"
              className="form-control"
              required
              placeholder="Kenji Morita"
              value={newStudent.name}
              onChange={(e) =>
                setNewStudent((p) => ({ ...p, name: e.target.value }))
              }
            />
          </div>
          <div>
            <label htmlFor="ff-stu-email" className="form-label small fw-medium">
              University Email
            </label>
            <input
              id="ff-stu-email"
              type="email"
              className="form-control"
              required
              placeholder="k.morita@focusflow.edu"
              value={newStudent.email}
              onChange={(e) =>
                setNewStudent((p) => ({ ...p, email: e.target.value }))
              }
            />
          </div>
          <div className="row g-3">
            <div className="col-6">
              <label htmlFor="ff-stu-dept" className="form-label small fw-medium">
                Department
              </label>
              <select
                id="ff-stu-dept"
                className="form-select"
                value={newStudent.department}
                onChange={(e) =>
                  setNewStudent((p) => ({ ...p, department: e.target.value }))
                }
              >
                <option>Computer Science</option>
                <option>Architecture</option>
                <option>Biomedical Eng.</option>
                <option>Economics</option>
                <option>Applied Design</option>
              </select>
            </div>
            <div className="col-6">
              <label htmlFor="ff-stu-year" className="form-label small fw-medium">
                Year
              </label>
              <select
                id="ff-stu-year"
                className="form-select"
                value={newStudent.year}
                onChange={(e) =>
                  setNewStudent((p) => ({ ...p, year: e.target.value }))
                }
              >
                <option>Year 1</option>
                <option>Year 2</option>
                <option>Year 3</option>
                <option>Year 4</option>
              </select>
            </div>
          </div>
          <div className="d-flex justify-content-end gap-2 pt-2">
            <Button variant="secondary" onClick={addModal.close}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Confirm Enrollment
            </Button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={Boolean(selectedStudent)}
        onClose={() => setSelectedStudent(null)}
        title={selectedStudent?.name || 'Student Profile'}
        subtitle={selectedStudent?.id}
      >
        {selectedStudent && (
          <div className="d-flex flex-column gap-3">
            <div className="ff-card-subtle p-3 d-flex justify-content-between">
              <div>
                <div className="small text-body-secondary">Department</div>
                <div className="fw-medium">{selectedStudent.department}</div>
              </div>
              <span className="ff-badge ff-badge-matcha align-self-center">
                {selectedStudent.status}
              </span>
            </div>
            <div className="row g-3">
              <div className="col-6">
                <div className="ff-card-subtle p-3">
                  <div className="small text-body-secondary">Cumulative GPA</div>
                  <div className="h5 fw-semibold mb-0 ff-tabular">
                    {selectedStudent.gpa}
                  </div>
                </div>
              </div>
              <div className="col-6">
                <div className="ff-card-subtle p-3">
                  <div className="small text-body-secondary">Attendance</div>
                  <div className="h5 fw-semibold mb-0 ff-tabular">
                    {selectedStudent.attendance}%
                  </div>
                </div>
              </div>
            </div>
            <div className="ff-card-subtle p-3">
              <div className="small text-body-secondary mb-1">
                Academic Advisor
              </div>
              <div className="fw-medium">{selectedStudent.advisor}</div>
              <div className="small text-body-secondary mt-2">
                {selectedStudent.email}
              </div>
            </div>
          </div>
        )}
      </Modal>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </motion.div>
  );
}
