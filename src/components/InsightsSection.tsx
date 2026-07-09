
import { insights } from '../data/content';

const InsightsSection = () => {
  return (
    <section id="insights" className="section section-light">
      <div className="container">
        <div className="text-center section-heading">
          <h2>Góc nhìn thị trường</h2>
        </div>
        <div className="grid grid-3 insights-grid">
          {insights.map(insight => (
            <div key={insight.id} className="insight-card">
              <div className="insight-image">
                <img src={insight.image} alt={insight.title} />
              </div>
              <div className="insight-content">
                <div className="insight-date">{insight.date}</div>
                <h3>{insight.title}</h3>
                <p>{insight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;
