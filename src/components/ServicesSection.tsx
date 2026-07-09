import { services } from '../data/content';
import * as LucideIcons from 'lucide-react';
import { motion } from 'framer-motion';

const ServicesSection = () => {
  return (
    <section id="services" className="section section-dark">
      <div className="container">
        <motion.div 
          className="text-center section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>Dịch vụ tư vấn</h2>
        </motion.div>
        <div className="grid grid-2 services-grid">
          {services.map((service, index) => {
            const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.HelpCircle;
            return (
              <motion.div 
                key={service.id} 
                className="service-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)", transition: { duration: 0.2 } }}
              >
                <div className="service-icon">
                  <IconComponent size={32} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
