import { motion } from 'framer-motion';
import { TESTIMONIALS } from '../../constants/testimonials.js';
import {
  slideUp,
  staggerContainer,
  defaultViewport,
} from '../../animations/motionVariants.js';
import { Card } from '../common/Card.jsx';

export function Testimonials() {
  return (
    <section className="ff-section ff-section-pad ff-surface-secondary">
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="mb-5"
        >
          <h2 className="ff-section-title mb-3">
            Adopted by academic leadership.
          </h2>
          <p className="ff-lead-copy mb-0">
            How university registrars and deans run calmer, faster academic
            terms with FocusFlow.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row g-4"
        >
          {TESTIMONIALS.map((item) => (
            <motion.div
              key={item.id}
              variants={slideUp}
              className="col-12 col-lg-4"
            >
              <Card className="p-4 h-100 d-flex flex-column justify-content-between">
                <p className="mb-4">{item.quote}</p>
                <div className="d-flex align-items-center gap-3 pt-3 border-top">
                  <div className="ff-avatar">{item.initials}</div>
                  <div>
                    <div className="small fw-semibold">{item.author}</div>
                    <div className="small text-body-secondary">{item.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
