import { useState, useEffect, useId } from 'react';
import { AlertCircle, ClipboardList, UserPlus } from 'lucide-react';
import { Card } from '../../common/Card.jsx';
import { Button } from '../../common/Button.jsx';
import { EmptyState } from '../../common/EmptyState.jsx';
import { ToastBanner } from '../../common/ToastBanner.jsx';
import { StudentCard } from './StudentCard.jsx';
import './StudentRegistry.css';

function createStudentId() {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function StudentRegistry() {
  const [studentName, setStudentName] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  const nameId = useId();
  const regNoId = useId();
  const errorId = useId();

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleAddStudent = (event) => {
    event.preventDefault();

    const trimmedName = studentName.trim();
    const trimmedRegNo = registerNumber.trim();

    if (!trimmedName || !trimmedRegNo) {
      setError('Please enter both Student Name and Register Number.');
      return;
    }

    const isDuplicate = students.some(
      (student) =>
        student.registerNumber.toLowerCase() === trimmedRegNo.toLowerCase(),
    );

    if (isDuplicate) {
      setError(`Register Number "${trimmedRegNo}" is already registered.`);
      return;
    }

    const newStudent = {
      id: createStudentId(),
      name: trimmedName,
      registerNumber: trimmedRegNo,
    };

    setStudents((prev) => [...prev, newStudent]);
    setStudentName('');
    setRegisterNumber('');
    setError('');
    setToast(`Registered ${trimmedName} (${trimmedRegNo})`);
  };

  const handleDeleteStudent = (id) => {
    const target = students.find((student) => student.id === id);
    setStudents((prev) => prev.filter((student) => student.id !== id));
    if (target) {
      setToast(`Removed ${target.name} (${target.registerNumber})`);
    }
  };

  return (
    <Card className="p-4 p-md-4 h-100 p2-sr-card">
      <div className="d-flex align-items-start justify-content-between gap-3">
        <div>
          <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
            <h3 className="h5 fw-semibold mb-0">Student Registry</h3>
            <span className="ff-badge ff-badge-matcha ff-tabular">
              {students.length} {students.length === 1 ? 'student' : 'students'}
            </span>
          </div>
          <p className="small text-body-secondary mb-0">
            Add and manage student records dynamically in memory.
          </p>
        </div>
        <div className="ff-icon-badge" aria-hidden="true">
          <ClipboardList size={18} strokeWidth={1.7} />
        </div>
      </div>

      <form onSubmit={handleAddStudent} noValidate className="d-flex flex-column gap-3">
        <div className="row g-3">
          <div className="col-12 col-sm-6">
            <label htmlFor={nameId} className="form-label small fw-medium">
              Student Name
            </label>
            <input
              id={nameId}
              type="text"
              className="form-control"
              placeholder="e.g. Aoi Takahashi"
              value={studentName}
              onChange={(event) => {
                setStudentName(event.target.value);
                if (error) setError('');
              }}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>

          <div className="col-12 col-sm-6">
            <label htmlFor={regNoId} className="form-label small fw-medium">
              Register Number
            </label>
            <input
              id={regNoId}
              type="text"
              className="form-control ff-tabular"
              placeholder="e.g. URK24CS1001"
              value={registerNumber}
              onChange={(event) => {
                setRegisterNumber(event.target.value);
                if (error) setError('');
              }}
              aria-describedby={error ? errorId : undefined}
              aria-invalid={Boolean(error)}
              required
            />
          </div>
        </div>

        {error && (
          <div id={errorId} className="p2-sr-alert" role="alert">
            <AlertCircle size={16} className="flex-shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <Button type="submit" variant="primary">
            <UserPlus size={15} aria-hidden="true" />
            Add Student
          </Button>
        </div>
      </form>

      <div className="flex-grow-1">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h4 className="small fw-semibold text-body-secondary mb-0">
            Registered Students
          </h4>
        </div>

        {students.length === 0 ? (
          <EmptyState
            title="No students registered"
            description="Enter a Student Name and Register Number above to add your first record."
            icon={UserPlus}
          />
        ) : (
          <div className="p2-sr-list" role="list" aria-label="Registered student records">
            {students.map((student) => (
              <div role="listitem" key={student.id}>
                <StudentCard student={student} onDelete={handleDeleteStudent} />
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastBanner message={toast} onDismiss={() => setToast('')} />
    </Card>
  );
}
