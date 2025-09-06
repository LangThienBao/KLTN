// client/src/pages/HomePage/HomePage.jsx
import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCart/ProductCard';
import Chatbox from '../../components/Chatbox/Chatbox';
import './HomePage.css';

/**
 * Component Home hiển thị trang chính với các phần sản phẩm.
 * Lấy sản phẩm từ API và render chúng bằng cách sử dụng ProductCard kèm theo các huy hiệu.
 */
const Home = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAdding, setIsAdding] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});

  // Thêm state mới để quản lý thông báo
  const [notification, setNotification] = useState({ message: '', type: '' });

  // State và logic cho slider banner
  const [currentSlide, setCurrentSlide] = useState(0);
  const bannerImages = useMemo(() => [
    'https://mobilecity.vn/public/assets/images/thanh-cong/mobilecity-giam-gia-su-kien-moi-nhat-trong-thang.jpg',
    'https://mobilecity.vn/public/assets/images/thanh-cong/mobilecity-giam-gia-su-kien-moi-nhat-trong-thang-2.jpg',
    'https://mobilecity.vn/public/assets/images/thanh-cong/mobilecity-giam-gia-su-kien-moi-nhat-trong-thang-3.jpg',
  ], []);

  // Logic tự động chuyển slide và chuyển đổi bằng dấu chấm
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % bannerImages.length);
    }, 5000); // Tự động chuyển slide sau mỗi 5 giây
    return () => clearInterval(slideInterval);
  }, [bannerImages.length]);

  const handleDotClick = useCallback((index) => {
    setCurrentSlide(index);
  }, []);

  // Logic mới cho carousel sản phẩm nổi bật
  const carouselRef = useRef(null);
  
  const scrollLeft = useCallback(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -200, behavior: 'smooth' });
    }
  }, []);

  const scrollRight = useCallback(() => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 200, behavior: 'smooth' });
    }
  }, []);

  // Tự động cuộn carousel mỗi 4 giây
  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
        const newScrollLeft = scrollLeft + 200;
        if (newScrollLeft >= scrollWidth - clientWidth) {
          carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carouselRef.current.scrollBy({ left: 200, behavior: 'smooth' });
        }
      }
    }, 4000);
    return () => clearInterval(scrollInterval);
  }, []);
  
  // === LOGIC MỚI CHO BỘ LỌC HÃNG VÀ SẮP XẾP ===
  const [selectedBrand, setSelectedBrand] = useState('Popular'); 
  const [availableBrands, setAvailableBrands] = useState([]);
  
  // State mới để quản lý số lượng sản phẩm hiển thị trong lưới
  const [productsToShow, setProductsToShow] = useState(15); 

  // === LOGIC MỚI CHO PHỤ KIỆN ===
  const [selectedAccessory, setSelectedAccessory] = useState('Phổ biến');
  // Lấy tên phụ kiện từ categories, không dùng mảng cứng
  const accessoryCategories = useMemo(() => [
    { id: 2, name: 'Máy tính bảng' },
    { id: 3, name: 'Đồng hồ thông minh' },
    { id: 4, name: 'Tai nghe' },
    { id: 5, name: 'Loa' },
    { id: 6, name: 'Sạc dự phòng' },
    { id: 7, name: 'Dây sạc & Cáp' }
  ], []);

  const handleAccessoryClick = useCallback((accessoryName) => {
    setSelectedAccessory(accessoryName);
    setProductsToShow(12); // Đã thay đổi số lượng sản phẩm hiển thị cố định là 12
    window.scrollTo({ top: document.querySelector('.accessory-products-section').offsetTop - 20, behavior: 'smooth' });
  }, []);
  
  // Hàm trích xuất hãng từ tên sản phẩm
  const extractBrandFromProductName = (productName) => {
    if (!productName) return null;
    const commonBrands = ['iPhone', 'Samsung', 'Xiaomi', 'Oppo', 'Vivo', 'Realme', 'Asus', 'Google', 'Nokia', 'Sony', 'OnePlus', 'Infinix', 'Tecno', 'Huawei', 'Motorola'];
    for (const brand of commonBrands) {
      if (productName.toLowerCase().startsWith(brand.toLowerCase())) {
        return brand;
      }
    }
    return null;
  };

  const handleBrandClick = useCallback((brand) => {
    setSelectedBrand(brand);
    setProductsToShow(15); // Reset số lượng hiển thị khi chọn hãng mới
    window.scrollTo({ top: document.querySelector('.brand-products-section').offsetTop - 20, behavior: 'smooth' });
  }, []);
  
  const handleViewMoreProducts = useCallback(() => {
    setProductsToShow(prev => prev + 15);
  }, []);
  
  // Lọc sản phẩm, đã bỏ sắp xếp
  const filteredProducts = useMemo(() => {
    if (selectedBrand === 'Popular') {
      return products.filter(p => p.view > 50); // Lọc sản phẩm phổ biến
    } else {
      return products.filter(p => p.name.toLowerCase().includes(selectedBrand.toLowerCase())); // Lọc theo hãng
    }
  }, [products, selectedBrand]);
  
  // === Đã sửa logic lọc phụ kiện ===
  const filteredAccessories = useMemo(() => {
    const accessoryCategoryIds = accessoryCategories.map(acc => acc.id);
    
    // Nếu chọn 'Phổ biến', lọc tất cả sản phẩm là phụ kiện và có view > 50
    if (selectedAccessory === 'Phổ biến') {
      return products.filter(p => 
        accessoryCategoryIds.includes(p.category_id) && p.view > 50
      );
    } 
    // Nếu chọn một phụ kiện cụ thể, tìm category_id tương ứng và lọc
    else {
      const selectedCategoryId = accessoryCategories.find(acc => acc.name === selectedAccessory)?.id;
      if (selectedCategoryId) {
        return products.filter(p => p.category_id === selectedCategoryId);
      }
    }
    return []; // Trả về mảng rỗng nếu không tìm thấy
  }, [products, selectedAccessory, accessoryCategories]);
  // === KẾT THÚC LOGIC SỬA ĐỔI ===


  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch('http://127.0.0.1:5000/api/products', {
          headers: { 'Content-Type': 'application/json' },
        });
        const text = await response.text();

        if (!response.ok) {
          console.error('Response không OK:', { status: response.status, text: text.slice(0, 100) });
          throw new Error(`Lỗi HTTP! Trạng thái: ${response.status}, Nội dung: ${text.slice(0, 100)}`);
        }
        const data = JSON.parse(text);

        // Nâng cấp sản phẩm với các thuộc tính bổ sung để hiển thị
        const enhancedProducts = data.map(product => ({
          ...product,
          image: product.thumbnail || '/placeholder.svg', // Ảnh dự phòng
          category: product.category_id === 1 ? 'nữ' : product.category_id === 2 ? 'nam' : null,
          badges: [
            product.quantity < 30 ? { type: 'limited', label: 'SỐ LƯỢNG HẠN CHẾ' } : null,
            product.view > 50 ? { type: 'popular', label: 'PHỔ BIẾN' } : null,
            product.price < 300000 ? { type: 'discount', label: '- GIÁ TỐT -' } : null,
          ].filter(Boolean),
          type: product.quantity < 10 ? 'bestseller' :
                 product.view > 50 ? 'popular' :
                 product.price < 300000 ? 'promotion' :
                 new Date(product.created_at) > new Date(Date.now() - 30*24*60*60*1000) ? 'newest' : null,
        }));
        setProducts(enhancedProducts);

        const brands = new Set();
        enhancedProducts.forEach(p => {
          const brand = extractBrandFromProductName(p.name);
          if (brand) {
            brands.add(brand);
          }
        });
        setAvailableBrands(Array.from(brands));

      } catch (err) {
        console.error('Lỗi khi lấy sản phẩm:', err);
        setError(`Không thể tải sản phẩm: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);


  // Lọc sản phẩm cho các phần khác nhau
  const hotProducts = useMemo(() => {
    const sortedProducts = [...products].sort((a, b) => b.quantity_sold - a.quantity_sold);
    return sortedProducts.slice(0, 10);
  }, [products]);
  const discountProducts = useMemo(() => products.filter(p => p.discount > 0).slice(0, 4), [products]);
  const popularProducts = useMemo(() => products.filter(p => p.type === 'popular').slice(0, 3), [products]);
  const bestsellerProducts = useMemo(() => products.filter(p => p.type === 'bestseller').slice(0, 3), [products]);
  const promotionProducts = useMemo(() => products.filter(p => p.type === 'promotion').slice(0, 3), [products]);
  
  const handleImageLoad = useCallback((id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }));
  }, []);

  // Cập nhật hàm handleAddToCart để hiển thị thông báo
  const handleAddToCart = useCallback((product) => {
    setIsAdding(product.id);
    
    try {
        addToCart(product);
        setNotification({ message: `Đã thêm sản phẩm ${product.name} vào giỏ hàng!`, type: 'success' });
    } catch (error) {
        console.error('Lỗi khi thêm sản phẩm:', error);
        setNotification({ message: 'Thêm sản phẩm thất bại!', type: 'error' });
    } finally {
        // Dừng hiệu ứng loading
        setTimeout(() => {
            setIsAdding(null);
        }, 500);

        // Xóa thông báo sau 3 giây
        setTimeout(() => {
            setNotification({ message: '', type: '' });
        }, 3000);
    }
  }, [addToCart]);

  const formatCurrency = (value) => {
    return value.toLocaleString('vi-VN') + '₫';
  };

  const renderProductGrid = useCallback((productsToRender, limit) => {
    if (loading) return <div className="loading-message">Đang tải sản phẩm...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!productsToRender || productsToRender.length === 0) return <p>Không có sản phẩm nào để hiển thị.</p>;

    return (
      <div className="product-grid">
        {productsToRender.slice(0, limit).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => handleAddToCart(product)}
            isAdding={isAdding === product.id}
            imageLoaded={imageLoaded[product.id]}
            onImageLoad={() => handleImageLoad(product.id)}
            formatCurrency={formatCurrency}
          />
        ))}
      </div>
    );
  }, [loading, error, handleAddToCart, isAdding, imageLoaded, handleImageLoad]);

  const renderProductCarousel = useCallback((productsToRender) => {
    if (loading) return <div className="loading-message">Đang tải sản phẩm...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!productsToRender || productsToRender.length === 0) return <p>Không có sản phẩm nào để hiển thị.</p>;

    return (
      <div className="carousel-container">
        <button onClick={scrollLeft} className="scroll-btn left-btn" aria-label="Scroll left">
          &#10094;
        </button>
        <div className="product-carousel" ref={carouselRef}>
          {productsToRender.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product)}
              isAdding={isAdding === product.id}
              imageLoaded={imageLoaded[product.id]}
              onImageLoad={() => handleImageLoad(product.id)}
              formatCurrency={formatCurrency}
            />
          ))}
        </div>
        <button onClick={scrollRight} className="scroll-btn right-btn" aria-label="Scroll right">
          &#10095;
        </button>
      </div>
    );
  }, [loading, error, handleAddToCart, isAdding, imageLoaded, handleImageLoad, scrollLeft, scrollRight]);

  // Hàm render grid sản phẩm mới, sử dụng cho cả Hãng và Phụ kiện
  const renderDynamicGrid = useCallback((productsToRender, className) => {
    if (loading) return <div className="loading-message">Đang tải sản phẩm...</div>;
    if (error) return <div className="error-message">{error}</div>;
    if (!productsToRender || productsToRender.length === 0) return <p>Không có sản phẩm nào để hiển thị.</p>;
  
    // Sử dụng slice để giới hạn số lượng sản phẩm.
    // Lưới phụ kiện sẽ giới hạn 12 sản phẩm để đảm bảo bố cục 2 hàng x 6 cột.
    const productsToDisplay = className === "accessory-product-grid" ? productsToRender.slice(0, 12) : productsToRender.slice(0, productsToShow);
    
    return (
      <div className="brand-products-content">
        <div className={className}>
          {productsToDisplay.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product)}
              isAdding={isAdding === product.id}
              imageLoaded={imageLoaded[product.id]}
              onImageLoad={() => handleImageLoad(product.id)}
              formatCurrency={formatCurrency}
            />
          ))}
        </div>
        {/* Nút Xem thêm chỉ hiển thị khi còn sản phẩm chưa hiển thị */}
        {productsToRender.length > productsToDisplay.length && (
          <div className="view-more-container">
            <button className="view-more-btn" onClick={handleViewMoreProducts}>
              Xem thêm sản phẩm
            </button>
          </div>
        )}
      </div>
    );
  }, [loading, error, handleAddToCart, isAdding, imageLoaded, handleImageLoad, productsToShow, handleViewMoreProducts]);

  return (
    <div className="home">
      {/* Phần Banner / Slider */}
      <div className="banner">
        <div className="banner-item" style={{ backgroundImage: `url(${bannerImages[currentSlide]})` }}>
          <h2>Sản phẩm nổi bật</h2>
          <p>Giá tốt nhất, ưu đãi lớn nhất</p>
        </div>
        <div className="slider-dots">
          {bannerImages.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${currentSlide === idx ? 'active' : ''}`}
              onClick={() => handleDotClick(idx)}
            ></span>
          ))}
        </div>
      </div>

      {/* Các Dịch vụ nổi bật (Icon Box) */}
      <div className="service-icons">
        <div className="service-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-truck">
            <rect x="1" y="3" width="15" height="10" rx="2" ry="2"></rect>
            <path d="M17 3h4l2 4v8a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2a1 1 0 0 0-1-1H0"></path>
            <circle cx="5.5" cy="18.5" r="2.5"></circle>
            <circle cx="18.5" cy="18.5" r="2.5"></circle>
          </svg>
          <span>Giao hàng siêu tốc</span>
        </div>
        <div className="service-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-dollar-sign">
            <line x1="12" y1="1" x2="12" y2="23"></line>
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
          </svg>
          <span>Trả góp 0%</span>
        </div>
        <div className="service-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-shield">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          <span>Bảo hành vàng</span>
        </div>
        <div className="service-item">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-refresh-cw">
            <polyline points="23 4 23 10 17 10"></polyline>
            <polyline points="1 20 1 14 7 14"></polyline>
            <path d="M3.5 15.2c-1.8-2.2-2.3-4.9-1.3-7.2s3.5-4 6.7-4l2-0.5a8 8 0 1 1-9.4 12"></path>
          </svg>
          <span>Thu cũ đổi mới</span>
        </div>
      </div>
      
      {/* Product List Section (Hot Products with Carousel) */}
      <div className="product-list-section">
        <div className="section-header">
          <h2>Sản phẩm bán chạy nhất</h2>
        </div>
        {renderProductCarousel(hotProducts)}
      </div>

      {/* Banner khuyến mãi giữa trang */}
      <div className="sale-banner-middle">
        <h2>GIẢM GIÁ LỚN!</h2>
        <p>Ưu đãi lên đến 20%.</p>
        <p>Nhân dịp khai trương cửa hàng.</p>
      </div>

      {/* Phần lựa chọn Hãng */}
      <div className="product-list-section brand-products-section">
        <div className="section-header">
          <div className="brand-and-sort-header">
            <h2>Hãng</h2>
            <button className={`brand-btn ${selectedBrand === 'Popular' ? 'active' : ''}`} onClick={() => handleBrandClick('Popular')}>Phổ biến</button>
            {availableBrands.map(brand => (
              <button 
                key={brand}
                className={`brand-btn ${selectedBrand === brand ? 'active' : ''}`} 
                onClick={() => handleBrandClick(brand)}>
                {brand}
              </button>
            ))}
          </div>
        </div>
        {/* Truyền class CSS cho grid sản phẩm Hãng */}
        {renderDynamicGrid(filteredProducts, "brand-product-grid")}
      </div>
      
      {/* === PHẦN MỚI: PHỤ KIỆN === */}
      <div className="product-list-section accessory-products-section">
        <div className="section-header">
          <div className="brand-and-sort-header">
            {/* phụ kiện đổi thành sản phẩm khác */}
            <h2>Sản phẩm khác</h2>
            {accessoryCategories.map(accessory => (
              <button 
                key={accessory.id}
                className={`brand-btn ${selectedAccessory === accessory.name ? 'active' : ''}`} 
                onClick={() => handleAccessoryClick(accessory.name)}>
                {accessory.name}
              </button>
            ))}
          </div>
        </div>
        {/* Truyền class CSS cho grid sản phẩm Phụ kiện */}
        {renderDynamicGrid(filteredAccessories, "accessory-product-grid")}
      </div>
      
      {/* Thêm phần hiển thị thông báo */}
      {notification.message && (
        <div className={`notification-container ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <Chatbox />
    </div>
  );
};

export default Home;