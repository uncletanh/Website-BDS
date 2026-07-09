import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PhilosophySection from './components/PhilosophySection';
import FeaturedProperties from './components/FeaturedProperties';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import InsightsSection from './components/InsightsSection';
import TrustSection from './components/TrustSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        {loading ? (
          <SplashScreen key="splash" finishLoading={() => setLoading(false)} />
        ) : (
          <div key="main-content">
            <Header />
            <main>
              <HeroSection />
              <AboutSection />
              <PhilosophySection />
              <FeaturedProperties />
              <ServicesSection />
              <ProcessSection />
              <InsightsSection />
              <TrustSection />
              <TestimonialsSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
