import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/content';

const SplashScreen = ({ finishLoading }: { finishLoading: () => void }) => {
  useEffect(() => {
    // Hide scrollbar while splash screen is active
    document.body.style.overflow = 'hidden';
    
    const timer = setTimeout(() => {
      document.body.style.overflow = 'auto';
      finishLoading();
    }, 2800); // Display for 2.8s
    
    return () => {
      document.body.style.overflow = 'auto';
      clearTimeout(timer);
    };
  }, [finishLoading]);

  return (
    <motion.div 
      className="splash-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div
        className="splash-logo"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {personalInfo.name}
      </motion.div>
      <motion.div 
        className="splash-line"
        initial={{ width: 0 }}
        animate={{ width: 120 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
      />
      <motion.div
        className="splash-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
      >
        Private Real Estate Advisory
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;
