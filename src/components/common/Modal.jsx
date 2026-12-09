import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { scaleIn } from '../../animations/motionVariants.js';

export function Modal({ isOpen, onClose, title, subtitle, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="ff-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ff-modal-title"
        >
          <motion.div
            className="ff-modal-panel p-4 p-md-4"
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="d-flex align-items-start justify-content-between gap-3 mb-3 pb-3 border-bottom">
              <div>
                <h2 id="ff-modal-title" className="h5 fw-semibold mb-1">
                  {title}
                </h2>
                {subtitle && (
                  <p className="small text-body-secondary mb-0">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                className="btn ff-btn ff-btn-ghost ff-btn-sm p-2"
                onClick={onClose}
                aria-label="Close dialog"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
