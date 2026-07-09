import { personalInfo } from '../data/content';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="hero split-hero section-dark">
      <div className="container hero-container grid grid-2">
        <motion.div 
          className="hero-content-left"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
          }}
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }} className="hero-eyebrow">
            {personalInfo.eyebrow}
          </motion.div>
          <motion.h1 variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }}>
            {personalInfo.heroHeadline}
          </motion.h1>
          <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }} className="hero-subheadline">
            {personalInfo.heroSubheadline}
          </motion.p>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }} className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Đặt lịch tư vấn</a>
            <a href="#properties" className="btn btn-outline-light">Xem bất động sản được tuyển chọn</a>
          </motion.div>
          <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: 0.8 }} className="hero-stats">
            {personalInfo.heroStats.map((stat, index) => (
              <div key={index} className="hero-stat-item">
                <span className="hero-stat-value">{stat.value}</span>
                <span className="hero-stat-label">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="hero-image-right"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="hero-image-wrapper">
            <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Bất động sản cao cấp" />
          </div>
          <motion.div 
            className="hero-floating-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="floating-title">Private Real Estate Advisory</div>
            <div className="floating-desc">Tư vấn cá nhân hóa cho từng quyết định tài sản.</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
