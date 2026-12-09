import { SearchX } from 'lucide-react';
import { Button } from './Button.jsx';

export function EmptyState({
  title = 'No matching records found',
  description = 'Adjust your search query or clear active department filters to see all entries.',
  actionLabel = 'Clear filters',
  onAction,
  icon: Icon = SearchX,
}) {
  return (
    <div className="ff-card-subtle text-center p-4 p-md-5 my-2">
      <div className="ff-icon-badge mx-auto mb-3">
        <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h3 className="h6 fw-semibold mb-2">{title}</h3>
      <p className="small text-body-secondary mx-auto mb-3 ff-lead-copy">
        {description}
      </p>
      {onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
