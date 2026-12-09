import { motion } from 'framer-motion';
import { HERO_STATS } from '../../constants/stats.js';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter.js';
import { slideUp, defaultViewport } from '../../animations/motionVariants.js';

function StatItem({ item }) {
  const { count, elementRef } = useAnimatedCounter(item.target, 1250);

  return (
    <div ref={elementRef} className="col-12 col-md-6 col-lg-3 ff-stat-cell p-4">
      <div className="ff-stat-value ff-tabular mb-1">
        {count.toLocaleString()}
        {item.suffix}
      </div>
      <div className="fw-semibold mb-1">{item.label}</div>
      <p className="small text-body-secondary mb-0">{item.detail}</p>
    </div>
  );
}

export function Stats() {
  return (
    <section className="py-3 py-md-4" aria-label="Institutional scale metrics">
      <div className="container">
        <motion.div
          variants={slideUp}
          initial="hidden"
          whileInView="visible"
          viewport={defaultViewport}
          className="ff-stats-bar overflow-hidden"
        >
          <div className="row g-0">
            {HERO_STATS.map((item) => (
              <StatItem key={item.id} item={item} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
