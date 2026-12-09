import { motion } from 'framer-motion';
import { Clock, ShieldCheck } from 'lucide-react';
import { pageTransition } from '../animations/motionVariants.js';
import { Contact } from '../components/landing/Contact.jsx';
import { Card } from '../components/common/Card.jsx';

export default function ContactPage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <section className="py-5 border-bottom ff-surface-secondary">
        <div className="container py-3">
          <div className="row justify-content-between align-items-end g-4">
            <div className="col-12 col-lg-7">
              <h1 className="ff-display-title mb-3">
                Campus Support &amp; Implementation
              </h1>
              <p className="ff-lead-copy mb-0">
                Direct access to academic onboarding specialists, registrar
                migration engineers, and campus infrastructure support.
              </p>
            </div>
            <div className="col-12 col-lg-4">
              <Card className="p-3 d-flex flex-column gap-2">
                <div className="d-flex align-items-center gap-2 small fw-medium">
                  <Clock size={15} aria-hidden="true" />
                  <span>Mon – Fri · 08:00 – 19:00 EST</span>
                </div>
                <div className="d-flex align-items-center gap-2 small text-body-secondary">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>24/7 Priority support during exam windows</span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Contact />
    </motion.div>
  );
}
