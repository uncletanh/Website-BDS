
import { contactInfo } from '../data/content';
import { Phone, Mail, MapPin } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="grid grid-2 contact-grid">
          <div className="contact-info-wrap">
            <h2 className="section-heading">Hãy bắt đầu bằng một cuộc tư vấn rõ ràng</h2>
            <p className="contact-description">
              Dù bạn đang muốn mua để ở, đầu tư, bán tài sản hay chỉ cần một góc nhìn khách quan về thị trường, tôi có thể đồng hành cùng bạn.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <Phone size={20} className="contact-icon" />
                <span>{contactInfo.phone}</span>
              </div>
              <div className="contact-item">
                <Mail size={20} className="contact-icon" />
                <span>{contactInfo.email}</span>
              </div>
              <div className="contact-item">
                <MapPin size={20} className="contact-icon" />
                <span>{contactInfo.address}</span>
              </div>
            </div>
            
            <div className="social-links">
              {contactInfo.zalo && <a href={contactInfo.zalo} target="_blank" rel="noreferrer">Zalo</a>}
              {contactInfo.facebook && <a href={contactInfo.facebook} target="_blank" rel="noreferrer">Facebook</a>}
              {contactInfo.linkedin && <a href={contactInfo.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            </div>
          </div>
          
          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Họ và tên</label>
                <input type="text" placeholder="Nhập họ và tên của bạn" required />
              </div>
              <div className="grid grid-2 form-row">
                <div className="form-group">
                  <label>Số điện thoại</label>
                  <input type="tel" placeholder="Nhập số điện thoại" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Nhập email" required />
                </div>
              </div>
              <div className="form-group">
                <label>Nhu cầu</label>
                <select required>
                  <option value="">Chọn nhu cầu của bạn</option>
                  <option value="buy">Mua bất động sản</option>
                  <option value="sell">Bán bất động sản</option>
                  <option value="invest">Đầu tư</option>
                  <option value="consult">Cần tư vấn</option>
                </select>
              </div>
              <div className="form-group">
                <label>Lời nhắn</label>
                <textarea rows={4} placeholder="Chia sẻ thêm về khu vực và ngân sách dự kiến của bạn..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-full">Gửi yêu cầu tư vấn</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
