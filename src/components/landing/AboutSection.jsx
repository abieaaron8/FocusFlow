import { motion } from 'framer-motion';
import { Compass, Layers, ShieldCheck } from 'lucide-react';
import { slideUp, defaultViewport } from '../../animations/motionVariants.js';
import { Card } from '../common/Card.jsx';

const PILLARS = [
  {
    icon: Compass,
    title: 'Calm Institutional Precision',
    description:
      'Built with Japanese product restraint so registrars and faculty navigate dense academic terms without visual fatigue.',
  },
  {
    icon: Layers,
    title: 'One Continuous Source of Truth',
    description:
      'Enrollment, daily attendance, examination moderation, and fee clearance flow from a single verified student record.',
  },
  {
    icon: ShieldCheck,
    title: 'Audit-Ready Governance',
    description:
      'Role-scoped permissions, grade change histories, and verifiable digital credentials built for modern university boards.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="ff-section ff-section-pad">
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row align-items-center g-5"
        >
          <div className="col-12 col-lg-5">
            <h2 className="ff-section-title mb-3">
              Software shaped for quiet academic focus.
            </h2>
            <p className="ff-lead-copy mb-4">
              Legacy university ERPs demand weeks of training and bury routine
              tasks under cluttered tabs. FocusFlow strips away noise so campus
              teams work with speed and confidence.
            </p>
            <div className="ff-surface-sand rounded-4 p-4">
              <div className="small text-body-secondary mb-1">
                Institutional Reliability
              </div>
              <div className="h4 fw-semibold mb-1 ff-tabular">99.98%</div>
              <p className="small text-body-secondary mb-0">
                Uptime during peak semester add-drop and examination grading
                windows.
              </p>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="d-flex flex-column gap-3">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Card key={pillar.title} className="p-4">
                    <div className="d-flex align-items-start gap-3">
                      <div className="ff-icon-badge">
                        <Icon size={19} strokeWidth={1.65} aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="h6 fw-semibold mb-1">{pillar.title}</h3>
                        <p className="small text-body-secondary mb-0">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
