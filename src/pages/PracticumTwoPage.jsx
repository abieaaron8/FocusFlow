import { motion } from 'framer-motion';
import { pageTransition } from '../animations/motionVariants.js';
import { BMI } from '../components/practicum2/BMI/BMI.jsx';
import { StudentRegistry } from '../components/practicum2/StudentRegistry/StudentRegistry.jsx';

export default function PracticumTwoPage() {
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
          <h2 className="h4 fw-semibold mb-1">Reusable UI Component Design</h2>
          <p className="small text-body-secondary mb-0">
            Practicum 2 — Independent BMI Calculator and Student Registry built
            with React <span className="fw-medium text-body">useState()</span>,
            event handling, conditional rendering, and list rendering.
          </p>
        </div>
        <span className="ff-badge ff-badge-matcha">Practicum No. 2</span>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-xl-6">
          <BMI />
        </div>
        <div className="col-12 d-xl-none">
          <hr className="my-0 opacity-25" />
        </div>
        <div className="col-12 col-xl-6">
          <StudentRegistry />
        </div>
      </div>
    </motion.div>
  );
}
