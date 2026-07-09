
import { philosophy } from '../data/content';
import { CheckCircle } from 'lucide-react';

const PhilosophySection = () => {
  return (
    <section className="section philosophy-section">
      <div className="container">
        <div className="text-center section-heading">
          <h2>Uy tín cá nhân là nền tảng của mọi giao dịch</h2>
        </div>
        <div className="grid grid-2 philosophy-grid">
          {philosophy.map(item => (
            <div key={item.id} className="philosophy-card">
              <div className="philosophy-icon">
                <CheckCircle size={32} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophySection;
