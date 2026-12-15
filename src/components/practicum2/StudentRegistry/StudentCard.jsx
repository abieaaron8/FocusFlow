import { Trash2 } from 'lucide-react';
import { Card } from '../../common/Card.jsx';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .join('')
    .slice(0, 2) || 'ST';
}

export function StudentCard({ student, onDelete }) {
  const initials = getInitials(student.name);

  return (
    <Card subtle className="p2-student-card">
      <div className="d-flex align-items-center gap-3 min-w-0">
        <div className="ff-avatar" aria-hidden="true">
          {initials}
        </div>
        <div className="min-w-0">
          <div className="fw-semibold text-break">{student.name}</div>
          <div className="mt-1">
            <span className="ff-badge ff-badge-stone ff-tabular">
              Reg No: {student.registerNumber}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="btn ff-btn ff-btn-sm p2-delete-btn"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name} (${student.registerNumber})`}
      >
        <Trash2 size={14} aria-hidden="true" />
        <span>Delete</span>
      </button>
    </Card>
  );
}
