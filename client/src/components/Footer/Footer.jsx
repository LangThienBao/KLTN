import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section store-system">
          <h3>HỆ THỐNG CỬA HÀNG</h3>
          <div className="store-list">
            <h4>Hà Nội</h4>
            <p>120 Thái Hà, Q. Đống Đa | <a href="#">Xem bản đồ</a></p>
            <p>Điện thoại: 0969.120.120</p>
            
            <h4>Hồ Chí Minh</h4>
            <p>123 Trần Quang Khải, Q.1 | <a href="#">Xem bản đồ</a></p>
            <p>Điện thoại: 0965.123.123</p>

            <h4>Đà Nẵng</h4>
            <p>97 Hàm Nghi, Q. Thanh Khê | <a href="#">Xem bản đồ</a></p>
            <p>Điện thoại: 097.123.7797</p>
          </div>
          <p className="hotline">Hotline CSKH: 097.120.66.88</p>
        </div>

        <div className="footer-section policies">
          <h3>QUY ĐỊNH - CHÍNH SÁCH</h3>
          <ul>
            <li><a href="#">Chính sách bảo hành</a></li>
            <li><a href="#">Chính sách vận chuyển</a></li>
            <li><a href="#">Chính sách đổi trả hàng</a></li>
            <li><a href="#">Chính sách bảo mật thông tin</a></li>
            <li><a href="#">Hướng dẫn thanh toán</a></li>
            <li><a href="#">Hướng dẫn mua hàng Online</a></li>
            <li><a href="#">Dịch vụ Ship COD Toàn quốc</a></li>
            <li><a href="#">Chính sách đại lý, phụ kiện</a></li>
          </ul>
        </div>
        
        <div className="footer-section newsletter-social">
          <div className="newsletter-section">
            <h3>ĐĂNG KÝ NHẬN BẢN TIN</h3>
            <div className="newsletter-form">
              <input type="email" placeholder="Nhập email của bạn..." />
              <button>Gửi</button>
            </div>
          </div>
          <div className="social-section">
            <h3>LIÊN KẾT</h3>
            <div className="social-links-list">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">Youtube</a>
              <a href="https://zalo.me" target="_blank" rel="noopener noreferrer">OA Zalo</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">Tiktok</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="copyright">© 2020 - MobileCity</p>
          <p className="consultation">Tư vấn và phát triển bởi: <a href="#">SUDO</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;