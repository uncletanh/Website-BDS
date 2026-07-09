
import { personalInfo, contactInfo } from '../data/content';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-3 footer-grid">
          <div className="footer-brand">
            <h2 className="footer-logo">{personalInfo.name}</h2>
            <p>{personalInfo.title}</p>
          </div>
          <div className="footer-links">
            <h3>Liên kết</h3>
            <ul>
              <li><a href="#about">Giới thiệu</a></li>
              <li><a href="#properties">Bất động sản</a></li>
              <li><a href="#services">Dịch vụ</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Liên hệ</h3>
            <p>{contactInfo.phone}</p>
            <p>{contactInfo.email}</p>
            <p>{contactInfo.address}</p>
          </div>
        </div>
        <div className="footer-bottom text-center">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
