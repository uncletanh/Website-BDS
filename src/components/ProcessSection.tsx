import { processSteps } from '../data/content';
import { motion } from 'framer-motion';

const ProcessSection = () => {
  return (
    <section id="process" className="section">
      <div className="container">
        <motion.div 
          className="text-center section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>Quy trình tư vấn rõ ràng, minh bạch</h2>
        </motion.div>
        <div className="process-timeline">
          {processSteps.map((step, index) => (
            <motion.div 
              key={step.id} 
              className="process-step"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="process-number">0{index + 1}</div>
              <div className="process-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
