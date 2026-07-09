import { useState, useEffect } from 'react';
import { personalInfo } from '../data/content';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container header-container">
        <div className="logo">
          <a href="#">{personalInfo.name}</a>
        </div>
        <nav className="nav-desktop">
          <ul>
            <li><a href="#about">Giới thiệu</a></li>
            <li><a href="#properties">Bất động sản</a></li>
            <li><a href="#services">Dịch vụ</a></li>
            <li><a href="#process">Quy trình</a></li>
            <li><a href="#insights">Góc nhìn</a></li>
            <li><a href="#contact">Liên hệ</a></li>
          </ul>
        </nav>
        <div className="header-cta">
          <a href="#contact" className="btn btn-primary btn-small">Đặt lịch tư vấn</a>
        </div>
      </div>
    </header>
  );
};

export default Header;
