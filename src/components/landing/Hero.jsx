import { motion } from 'framer-motion';
import { blurReveal, staggerContainer } from '../../animations/motionVariants.js';
import { Button } from '../common/Button.jsx';
import { HeroIllustration } from './HeroIllustration.jsx';

export function Hero({ onGetStarted, onExploreDashboard }) {
  return (
    <section id="home" className="ff-section py-5">
      <div className="container py-4 py-lg-5 my-lg-2">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              <motion.h1 variants={blurReveal} className="ff-display-title mb-4">
                Smarter Academic Management, Designed for Modern Universities.
              </motion.h1>

              <motion.p variants={blurReveal} className="ff-lead-copy mb-4 pb-2">
                Manage students, attendance, examinations, faculty and academic
                operations from one beautifully organized platform.
              </motion.p>

              <motion.div
                variants={blurReveal}
                className="d-flex flex-wrap align-items-center gap-3 mb-4"
              >
                <Button variant="primary" size="lg" onClick={onGetStarted}>
                  Get Started
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={onExploreDashboard}
                >
                  Explore Dashboard
                </Button>
              </motion.div>

              <motion.p
                variants={blurReveal}
                className="small text-body-secondary mb-0"
              >
                Trusted across registrars, academic deans, and multi-campus
                faculties.
              </motion.p>
            </motion.div>
          </div>

          <div className="col-12 col-lg-6">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
