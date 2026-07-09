
import { trustPoints } from '../data/content';
import { Shield } from 'lucide-react';

const TrustSection = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="trust-layout grid grid-2">
          <div className="trust-content">
            <h2 className="section-heading">Vì sao khách hàng tin tưởng tôi?</h2>
            <ul className="trust-list">
              {trustPoints.map((point, index) => (
                <li key={index}>
                  <Shield size={20} className="trust-icon" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="trust-image">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Sự tin tưởng" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
