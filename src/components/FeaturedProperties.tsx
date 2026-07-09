import { properties } from '../data/content';
import { MapPin, Maximize, BedDouble, Bath } from 'lucide-react';
import { motion } from 'framer-motion';

const FeaturedProperties = () => {
  return (
    <section id="properties" className="section section-light">
      <div className="container">
        <motion.div 
          className="text-center section-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2>Bất động sản được tuyển chọn</h2>
          <p>Mỗi bất động sản được lựa chọn dựa trên vị trí, tiềm năng, pháp lý, giá trị sử dụng và khả năng tăng trưởng dài hạn.</p>
        </motion.div>
        
        <div className="grid grid-2 property-grid">
          {properties.map((property, index) => (
            <motion.div 
              key={property.id} 
              className="property-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="property-image">
                <div className="property-tag">{property.tag}</div>
                <img src={property.image} alt={property.name} />
              </div>
              <div className="property-content">
                <h3>{property.name}</h3>
                <div className="property-location">
                  <MapPin size={16} />
                  <span>{property.location}</span>
                </div>
                <div className="property-price">{property.price}</div>
                <div className="property-features">
                  <span><Maximize size={16} /> {property.area}</span>
                  <span><BedDouble size={16} /> {property.beds} PN</span>
                  <span><Bath size={16} /> {property.baths} PT</span>
                </div>
                <p className="property-description">{property.description}</p>
                <a href="#contact" className="btn btn-outline-dark btn-full">Xem chi tiết</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
