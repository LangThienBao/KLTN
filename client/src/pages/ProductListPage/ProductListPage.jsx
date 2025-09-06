// client/src/pages/ProductListPage/ProductListPage.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useCart } from '../../context/CartContext';
import ProductCard from '../../components/ProductCart/ProductCard';
import './ProductListPage.css';
import { useLocation } from 'react-router-dom'; // Để đọc query params

const ProductListPage = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isAdding, setIsAdding] = useState(null);
  const [imageLoaded, setImageLoaded] = useState({});

  const location = useLocation(); // Hook để truy cập đối tượng location
  const queryParams = new URLSearchParams(location.search);
  const productFilterType = queryParams.get('type'); // Lấy type từ URL: ?type=new, ?type=hot, ?type=discount

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetch('http://127.0.0.1:5000/api/products', {
          headers: { 'Content-Type': 'application/json' },
        });
        const text = await response.text();

        if (!response.ok) {
          console.error('Response không OK:', { status: response.status, text: text.slice(0, 100) });
          throw new Error(`HTTP error! Status: ${response.status}, Body: ${text.slice(0, 100)}`);
        }
        const data = JSON.parse(text);

        const enhancedProducts = data.map(product => ({
          ...product,
          image: product.thumbnail || '/placeholder.svg',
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

        let filtered = enhancedProducts;
        if (productFilterType) {
          if (productFilterType === 'hot') {
            filtered = enhancedProducts.filter(p => p.view > 50);
          } else if (productFilterType === 'new') {
            filtered = enhancedProducts.filter(p => p.type === 'newest');
          } else if (productFilterType === 'discount') {
            filtered = enhancedProducts.filter(p => p.discount > 0);
          }
        }
        setProducts(filtered);
      } catch (err) {
        console.error('Lỗi khi lấy sản phẩm:', err);
        setError(`Không thể tải sản phẩm: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [productFilterType]); // Re-fetch when filter type changes

  const handleImageLoad = useCallback((id) => {
    setImageLoaded(prev => ({ ...prev, [id]: true }));
  }, []);

  const handleAddToCart = useCallback((product) => {
    setIsAdding(product.id);
    addToCart(product);
    setTimeout(() => {
      setIsAdding(null);
      alert(`Đã thêm ${product.name} vào giỏ hàng!`);
    }, 1000);
  }, [addToCart]);

  if (loading) return <div className="product-list-page-loading">Đang tải sản phẩm...</div>;
  if (error) return <div className="product-list-page-error">{error}</div>;

  const getPageTitle = () => {
    if (productFilterType === 'hot') return 'Sản phẩm nổi bật';
    if (productFilterType === 'new') return 'Sản phẩm mới về';
    if (productFilterType === 'discount') return 'Sản phẩm đang giảm giá';
    return 'Tất cả sản phẩm';
  };

  return (
    <div className="product-list-page">
      <h1>{getPageTitle()}</h1>
      <div className="product-grid-list-page">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={() => handleAddToCart(product)}
              isAdding={isAdding === product.id}
              imageLoaded={imageLoaded[product.id]}
              onImageLoad={() => handleImageLoad(product.id)}
              formatCurrency={(value) => value.toLocaleString('vi-VN') + '₫'}
            />
          ))
        ) : (
          <p>Không tìm thấy sản phẩm nào.</p>
        )}
      </div>
    </div>
  );
};

export default ProductListPage;