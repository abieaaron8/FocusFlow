import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Hero } from '../components/landing/Hero.jsx';
import { Stats } from '../components/landing/Stats.jsx';
import { Features } from '../components/landing/Features.jsx';
import { DashboardPreview } from '../components/landing/DashboardPreview.jsx';
import { AboutSection } from '../components/landing/AboutSection.jsx';
import { Testimonials } from '../components/landing/Testimonials.jsx';
import { Contact } from '../components/landing/Contact.jsx';

export default function LandingPage({ onOpenLogin }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const handleExploreDashboard = () => {
    const preview = document.getElementById('dashboard');
    if (preview) {
      preview.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    navigate('/dashboard');
  };

  return (
    <>
      <Hero
        onGetStarted={onOpenLogin}
        onExploreDashboard={handleExploreDashboard}
      />
      <Stats />
      <Features />
      <DashboardPreview />
      <AboutSection />
      <Testimonials />
      <Contact />
    </>
  );
}
