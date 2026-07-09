
import { testimonials } from '../data/content';
import { Quote } from 'lucide-react';

const TestimonialsSection = () => {
  return (
    <section className="section section-dark">
      <div className="container">
        <div className="grid grid-3 testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <Quote size={32} className="testimonial-icon" />
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <div className="author-name">{testimonial.author}</div>
                <div className="author-role">{testimonial.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
