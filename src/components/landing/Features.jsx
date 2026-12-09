import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PLATFORM_FEATURES } from '../../constants/features.js';
import {
  slideUp,
  staggerContainer,
  defaultViewport,
} from '../../animations/motionVariants.js';
import { IconMapper } from '../common/IconMapper.jsx';
import { Card } from '../common/Card.jsx';

export function Features() {
  return (
    <section id="features" className="ff-section ff-section-pad">
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row justify-content-between align-items-end g-3 mb-5"
        >
          <div className="col-12 col-lg-7">
            <h2 className="ff-section-title mb-3">
              Every core academic workflow, thoughtfully unified.
            </h2>
            <p className="ff-lead-copy mb-0">
              Ten connected modules built around how university registrars,
              advisors, and faculty actually run a term.
            </p>
          </div>
          <div className="col-12 col-lg-auto">
            <span className="ff-badge ff-badge-stone">
              Modular by department
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row g-3 g-md-4"
        >
          {PLATFORM_FEATURES.map((feature, index) => {
            const isPrimaryPillar = index < 2;
            const colClass = isPrimaryPillar
              ? 'col-12 col-md-6'
              : 'col-12 col-sm-6 col-lg-3';

            return (
              <motion.div
                key={feature.id}
                variants={slideUp}
                className={colClass}
              >
                <Link
                  to={feature.route}
                  className="text-decoration-none text-reset d-block h-100"
                >
                  <Card
                    interactive
                    className={`h-100 d-flex flex-column justify-content-between ${
                      isPrimaryPillar ? 'p-4 p-lg-5' : 'p-4'
                    }`}
                  >
                    <div>
                      <div className="d-flex align-items-start justify-content-between gap-2 mb-3">
                        <div className="ff-icon-badge">
                          <IconMapper name={feature.icon} size={19} />
                        </div>
                        <span className="ff-badge ff-badge-stone">
                          {feature.tag}
                        </span>
                      </div>

                      <h3
                        className={`${
                          isPrimaryPillar ? 'h5' : 'h6'
                        } fw-semibold mb-2`}
                      >
                        {feature.title}
                      </h3>
                      <p className="small text-body-secondary mb-3">
                        {feature.description}
                      </p>
                    </div>

                    <div className="d-flex align-items-center gap-1 small fw-medium text-body-secondary">
                      <span>Open module</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
