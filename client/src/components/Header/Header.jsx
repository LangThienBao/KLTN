import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Header.css";

const Header = ({ onSearchClick }) => {
  const { getTotalItems } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Vẫn giữ lại cho mục đích sử dụng trong tương lai hoặc trên thiết bị di động
  const [isDienThoaiDropdownOpen, setIsDienThoaiDropdownOpen] = useState(false); // State cho dropdown "Điện thoại"

  return (
    <header className={`header`}>
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            QB Mobile
          </Link>
        </div>

        <div className="location-selector">
          <span>Xem giá, tồn kho tại:</span>
          <select>
            <option value="hanoi">Hà Nội</option>
            <option value="danang">Đà Nẵng</option>
            <option value="hcm">Hồ Chí Minh</option>
          </select>
        </div>

        <div className="main-search-box">
          <input type="text" placeholder="Tìm kiếm sản phẩm..." />
          <span className="search-icon">🔍</span>
        </div>

        {/* Hotline */}
        <div className="hotline">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-telephone-fill" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702A18.634 18.634 0 0 1 1.96 8.82L.5 6.46a18.634 18.634 0 0 1-.303-2.676c.363-1.031.688-2.137 1.428-2.877L1.885.511z"/>
          </svg>
          <span>Hotline: 0969-120-120</span>
        </div>

        {/* Cart Icon */}
        <Link to="/cart" className="cart-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-cart-fill" viewBox="0 0 16 16">
            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.485-.379L1.11 3H.5a.5.5 0 0 1-.5-.5zM6 14a1 1 0 1 1-2 0 1 1 0 0 1 2 0zm7 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0z"/>
          </svg>
          Giỏ hàng
          {getTotalItems() > 0 && <span className="cart-count">{getTotalItems()}</span>}
        </Link>

        <div className="auth-buttons">
          <Link to="/login" className="auth-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-fill" viewBox="0 0 16 16">
              <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
            </svg>
            Đăng nhập
          </Link>
          <Link to="/register" className="auth-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-person-plus-fill" viewBox="0 0 16 16">
              <path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
              <path fillRule="evenodd" d="M13.5 5a.5.5 0 0 1 .5.5V7h1.5a.5.5 0 0 1 0 1H14v1.5a.5.5 0 0 1-1 0V8h-1.5a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5z"/>
            </svg>
            Đăng ký
          </Link>
        </div>

        <div className="info-links">
          <Link to="/">TIN TỨC</Link>
          <Link to="/">TRA CỨU BH</Link>
        </div>
      </div>

      <nav className="second-nav">
        <ul>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-phone-fill" viewBox="0 0 16 16">
                <path d="M12 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h8zm-1 1v1H5V2h6zM5 14h6v-1H5v1z" />
              </svg>
              Điện thoại
            </span>
          </li>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-tablet-fill" viewBox="0 0 16 16">
                <path d="M4 1a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H4z" />
              </svg>
              Máy tính bảng
            </span>
          </li>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-keyboard-fill" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4zM4.5 9h2A1.5 1.5 0 0 0 8 7.5V6a.5.5 0 0 1 1 0v1.5A1.5 1.5 0 0 0 10.5 9h2a.5.5 0 0 1 0 1h-2A1.5 1.5 0 0 0 9 11.5V13a.5.5 0 0 1-1 0v-1.5A1.5 1.5 0 0 0 6.5 10h-2a.5.5 0 0 1 0-1z" />
              </svg>
              Phụ kiện
            </span>
          </li>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-smartwatch" viewBox="0 0 16 16">
                <path d="M12 1a1 1 0 0 1 1 1v3H9V2a1 1 0 0 1 1-1h2zM4 1a1 1 0 0 1 1 1v3H2V2a1 1 0 0 1 1-1h1zm7 4H5v7h6V5zm-4.5 9a.5.5 0 0 0 0 1H8v1.5a.5.5 0 0 0 1 0V14h.5a.5.5 0 0 0 0-1h-6z" />
              </svg>
              Đồng hồ thông minh
            </span>
          </li>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-headphones" viewBox="0 0 16 16">
                <path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.5a.5.5 0 0 1 0-1H11A1.5 1.5 0 0 0 12.5 11V6a4 4 0 0 0-4-4z" />
              </svg>
              Tai nghe
            </span>
          </li>
          <li>
            <span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-tools" viewBox="0 0 16 16">
                <path d="M1 0a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2.586a1 1 0 0 0 .707-.293l1.9-1.9a1 1 0 0 0 .293-.707V1a1 1 0 0 0-1-1H1zM4 1h1.586L4 2.586V1zM9 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h2.586a1 1 0 0 0 .707-.293l1.9-1.9a1 1 0 0 0 .293-.707V1a1 1 0 0 0-1-1H9zM12 1h1.586L12 2.586V1zM1 6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.586a1 1 0 0 0 .707-.293l1.9-1.9a1 1 0 0 0 .293-.707V7a1 1 0 0 0-1-1H1zM4 7h1.586L4 8.586V7zM9 6a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h2.586a1 1 0 0 0 .707-.293l1.9-1.9a1 1 0 0 0 .293-.707V7a1 1 0 0 0-1-1H9zM12 7h1.586L12 8.586V7z"/>
              </svg>
              Sửa chữa
            </span>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;