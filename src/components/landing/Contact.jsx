import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { slideUp, defaultViewport } from '../../animations/motionVariants.js';
import { Card } from '../common/Card.jsx';
import { Button } from '../common/Button.jsx';

const INITIAL_FORM = {
  fullName: '',
  institution: '',
  email: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="ff-section ff-section-pad">
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="row g-5 align-items-start"
        >
          <div className="col-12 col-lg-5">
            <h2 className="ff-section-title mb-3">
              Speak with our university onboarding team.
            </h2>
            <p className="ff-lead-copy mb-4">
              Schedule an institutional walkthrough or migrate existing cohort
              records with dedicated academic engineers.
            </p>

            <div className="d-flex flex-column gap-3">
              <div className="ff-card-subtle p-3 d-flex align-items-center gap-3">
                <div className="ff-icon-badge">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="small text-body-secondary">Admissions &amp; Desk</div>
                  <a
                    href="mailto:hello@focusflow.edu"
                    className="fw-medium text-decoration-none text-reset"
                  >
                    hello@focusflow.edu
                  </a>
                </div>
              </div>

              <div className="ff-card-subtle p-3 d-flex align-items-center gap-3">
                <div className="ff-icon-badge">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="small text-body-secondary">Campus Line</div>
                  <span className="fw-medium ff-tabular">+1 (617) 495-3820</span>
                </div>
              </div>

              <div className="ff-card-subtle p-3 d-flex align-items-center gap-3">
                <div className="ff-icon-badge">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div>
                  <div className="small text-body-secondary">Headquarters</div>
                  <span className="fw-medium">
                    240 Academic Way, Cambridge, MA
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <Card className="p-4 p-md-5">
              {submitted ? (
                <div className="text-center py-4">
                  <div className="ff-icon-badge mx-auto mb-3">
                    <CheckCircle2 size={20} aria-hidden="true" />
                  </div>
                  <h3 className="h5 fw-semibold mb-2">
                    Institutional inquiry received
                  </h3>
                  <p className="small text-body-secondary mb-4">
                    Our academic solutions architect will respond within one
                    business day with a tailored sandbox environment.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-12 col-sm-6">
                      <label htmlFor="ff-contact-name" className="form-label small fw-medium">
                        Full Name
                      </label>
                      <input
                        id="ff-contact-name"
                        type="text"
                        className="form-control"
                        placeholder="Dr. Haruka Mizuno"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                        required
                      />
                    </div>
                    <div className="col-12 col-sm-6">
                      <label htmlFor="ff-contact-inst" className="form-label small fw-medium">
                        University or School
                      </label>
                      <input
                        id="ff-contact-inst"
                        type="text"
                        className="form-control"
                        placeholder="Northbridge University"
                        value={form.institution}
                        onChange={handleChange('institution')}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="ff-contact-email" className="form-label small fw-medium">
                        Institutional Email
                      </label>
                      <input
                        id="ff-contact-email"
                        type="email"
                        className="form-control"
                        placeholder="registrar@university.edu"
                        value={form.email}
                        onChange={handleChange('email')}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="ff-contact-msg" className="form-label small fw-medium">
                        How can we assist your campus?
                      </label>
                      <textarea
                        id="ff-contact-msg"
                        rows={4}
                        className="form-control"
                        placeholder="Tell us about your student count, term schedule, or migration timeline."
                        value={form.message}
                        onChange={handleChange('message')}
                        required
                      />
                    </div>
                    <div className="col-12 pt-2 d-flex justify-content-end">
                      <Button type="submit" variant="primary" size="lg">
                        Request Walkthrough
                      </Button>
                    </div>
                  </div>
                </form>
              )}
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
