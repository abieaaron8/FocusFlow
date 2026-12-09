import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

export function ToastBanner({ message, onDismiss }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.22 }}
          className="position-fixed bottom-0 start-50 translate-middle-x mb-4 px-3 z-3"
          role="status"
          aria-live="polite"
        >
          <div className="ff-card px-3 py-2 d-flex align-items-center gap-2 shadow-lg">
            <CheckCircle2
              size={16}
              className="text-success flex-shrink-0"
              aria-hidden="true"
            />
            <span className="small fw-medium">{message}</span>
            {onDismiss && (
              <button
                type="button"
                className="btn ff-btn ff-btn-ghost ff-btn-sm p-1 ms-1"
                onClick={onDismiss}
                aria-label="Dismiss notification"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
