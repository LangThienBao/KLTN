import React, { useState, useEffect, useCallback } from 'react';
import './Chatbox.css';

// ⚠️ CHÚ Ý: Bạn cần thay thế các hàm giả lập này bằng lời gọi API thực tế tới backend của bạn.
// Dữ liệu được trả về phải khớp với cấu trúc trong CSDL của bạn.

const fetchProductsFromDatabase = async () => {
  try {
    // ⚠️ Thay thế dòng dưới đây bằng API endpoint thực tế để lấy danh sách sản phẩm
    // Ví dụ: const response = await fetch('/api/products');
    // const data = await response.json();
    // return data;

    // Dữ liệu giả lập dựa trên CSDL của bạn (Bảng 'products')
    return [
      { product_id: 1, name: 'iPhone 15 Pro Max', price: '32.990.000', image_url: 'https://cdn.hoanghamobile.com/images/products/2023/09/iphone-15-pro-max-thumb.png' },
      { product_id: 2, name: 'Samsung Galaxy S24 Ultra', price: '29.990.000', image_url: 'https://cdn.hoanghamobile.com/images/products/2024/01/samsung-galaxy-s24-ultra-thumb.png' },
      { product_id: 3, name: 'Xiaomi 14 Ultra', price: '26.990.000', image_url: 'https://cdn.hoanghamobile.com/images/products/2024/03/xiaomi-14-ultra-thumb.png' },
    ];
  } catch (error) {
    console.error('Lỗi khi lấy dữ liệu sản phẩm:', error);
    return [];
  }
};

const createOrder = async (orderData) => {
  try {
    // ⚠️ Thay thế dòng dưới đây bằng API endpoint thực tế để tạo đơn hàng
    // Ví dụ: const response = await fetch('/api/orders', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(orderData),
    // });
    // const result = await response.json();
    // return result;

    // Giả lập phản hồi thành công từ backend
    console.log('Tạo đơn hàng thành công với dữ liệu:', orderData);
    return { success: true, orderId: 12345, status: 'Đang xử lý' };
  } catch (error) {
    console.error('Lỗi khi tạo đơn hàng:', error);
    return { success: false, error: 'Lỗi server' };
  }
};

const Chatbox = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({ name: '', phone: '', address: '' });
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);

  useEffect(() => {
    const initializeChat = async () => {
      if (!hasGreeted) {
        const productSuggestions = await fetchProductsFromDatabase();
        const initialMessage = 'Chào bạn! Mobile City có thể hỗ trợ gì cho bạn? Bạn có thể xem các sản phẩm nổi bật dưới đây hoặc hỏi về thông tin sản phẩm khác nhé!';
        setMessages([{ text: initialMessage, sender: 'bot', suggestions: productSuggestions }]);
        setHasGreeted(true);
      }
    };
    initializeChat();
  }, [hasGreeted]);

  const predefinedResponses = {
    // Các response tĩnh...
    stock: ['Dạ, sản phẩm này hiện đang có sẵn tại các chi nhánh Hà Nội, Đà Nẵng, và Hồ Chí Minh. Anh/chị có muốn kiểm tra tồn kho cụ thể không ạ?'],
    shipping: ['Thời gian giao hàng dự kiến là 2-3 ngày làm việc trong nội thành và 3-5 ngày đối với ngoại thành. Anh/chị có thể cung cấp địa chỉ để em kiểm tra chính xác hơn.'],
    warranty: ['Tất cả sản phẩm tại Mobile City đều được bảo hành chính hãng 12 tháng. Anh/chị có thể mang máy đến bất kỳ chi nhánh nào để được hỗ trợ ạ.'],
    promotion: ['Hiện tại Mobile City đang có chương trình trả góp 0% lãi suất qua thẻ tín dụng và giảm giá trực tiếp cho một số dòng máy. Anh/chị quan tâm dòng máy nào ạ?'],
    configuration: ['Dạ, để em kiểm tra cấu hình chi tiết cho anh/chị ạ! Anh/chị vui lòng cho em biết tên sản phẩm nhé.']
  };

  const paymentOptions = [
    { id: 1, name: 'Chuyển khoản QR ngân hàng', text: 'Quét mã QR để thanh toán. Vui lòng ghi chú "Tên_SĐT" để bọn em check đơn nhanh nhất ạ!' },
    { id: 2, name: 'Thanh toán COD (Thanh toán khi nhận hàng)', text: 'Anh/chị vui lòng nhập đầy đủ thông tin để em lên đơn ạ!' },
  ];

  const getRandomResponse = useCallback((responses) => responses[Math.floor(Math.random() * responses.length)], []);

  const handleSendMessage = useCallback(async () => {
    if (!inputMessage.trim()) return;
    setMessages(prev => [...prev, { text: inputMessage, sender: 'user' }]);
    setInputMessage('');

    setTimeout(async () => {
      const lowerInput = inputMessage.toLowerCase();
      let botResponse;

      if (lowerInput.includes('giá') || lowerInput.includes('bao nhiêu')) {
        botResponse = 'Dạ, sản phẩm anh/chị đang quan tâm có giá niêm yết là 29.990.000 VNĐ. Có chương trình khuyến mãi nào Mobile City sẽ báo ngay ạ!';
      } else if (lowerInput.includes('còn hàng') || lowerInput.includes('tồn kho') || lowerInput.includes('chi nhánh')) {
        botResponse = getRandomResponse(predefinedResponses.stock);
      } else if (lowerInput.includes('bảo hành')) {
        botResponse = getRandomResponse(predefinedResponses.warranty);
      } else if (lowerInput.includes('khuyến mãi') || lowerInput.includes('khuyen mai') || lowerInput.includes('trả góp')) {
        botResponse = getRandomResponse(predefinedResponses.promotion);
      } else if (lowerInput.includes('cấu hình') || lowerInput.includes('thông số kỹ thuật')) {
        botResponse = getRandomResponse(predefinedResponses.configuration);
      } else if (lowerInput.includes('ship') || lowerInput.includes('giao hàng')) {
        botResponse = getRandomResponse(predefinedResponses.shipping);
      } else if (orderConfirmed && (lowerInput.includes('mua thêm') || lowerInput.includes('xem trạng thái'))) {
        if (lowerInput.includes('mua thêm')) {
          const productSuggestions = await fetchProductsFromDatabase();
          botResponse = 'Ok ạ, anh/chị muốn mua thêm sản phẩm nào ạ?';
          setMessages(prev => [...prev, { text: botResponse, sender: 'bot', suggestions: productSuggestions }]);
          setOrderConfirmed(false);
          return;
        } else {
          // ⚠️ Logic này cần gọi API để lấy trạng thái đơn hàng dựa trên số điện thoại khách hàng
          // Ví dụ: const orderStatus = await fetch(`/api/order_status?phone=${customerInfo.phone}`);
          botResponse = `Em đang kiểm tra trạng thái đơn hàng của anh/chị với SĐT: ${customerInfo.phone}. Đơn hàng đang ở trạng thái "Đang đóng gói".`;
        }
      } else {
        botResponse = 'Em chưa rõ yêu cầu của anh/chị ạ! Anh/chị có thể hỏi lại chi tiết hơn không ạ?';
      }

      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 500);
  }, [inputMessage, getRandomResponse, orderConfirmed, customerInfo.phone]);

  const handleAddToCart = useCallback((product) => {
    const isAlreadyInCart = cartItems.some(item => item.product_id === product.product_id);
    if (isAlreadyInCart) {
      setMessages(prev => [...prev, { text: `${product.name} đã có trong giỏ hàng rồi ạ!`, sender: 'bot' }]);
      return;
    }

    setCartItems(prev => [...prev, product]);
    setMessages(prev => [...prev, { text: `Đã thêm ${product.name} vào giỏ hàng! Tổng cộng có ${cartItems.length + 1} sản phẩm.`, sender: 'bot' }]);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { text: 'Anh/chị muốn thanh toán hay mua thêm sản phẩm khác ạ?', sender: 'bot', payment: paymentOptions }
      ]);
    }, 500);
  }, [cartItems]);

  const handlePaymentSelect = useCallback((method) => {
    setPaymentMethod(method);
    if (method.id === 1) {
      setMessages(prev => [...prev, { text: 'Anh/chị vui lòng chuyển khoản theo thông tin dưới đây và nhắn tin xác nhận để bên em lên đơn nhé!', sender: 'bot', qr: 'https://qrco.de/bg4FTG' }]);
    } else {
      setMessages(prev => [...prev, { text: 'Anh/chị vui lòng nhập đầy đủ thông tin để bên em lên đơn ạ:', sender: 'bot' }]);
    }
  }, []);

  const handleInfoSubmit = useCallback(async () => {
    if (customerInfo.name && customerInfo.phone && customerInfo.address) {
      const orderData = {
        cart: cartItems.map(item => ({ product_id: item.product_id, quantity: 1 })),
        customer: customerInfo,
        payment_method: paymentMethod.name
      };

      const result = await createOrder(orderData);
      
      if (result.success) {
        setMessages(prev => [
          ...prev,
          { text: `Cảm ơn anh/chị ${customerInfo.name}! Đơn hàng #${result.orderId} đã được ghi nhận. Bên em sẽ liên hệ lại để xác nhận sớm nhất ạ!`, sender: 'bot' }
        ]);
        setOrderConfirmed(true);
        setCustomerInfo({ name: '', phone: '', address: '' });
        setPaymentMethod(null);
      } else {
        setMessages(prev => [...prev, { text: 'Có lỗi xảy ra khi tạo đơn hàng. Anh/chị vui lòng thử lại sau!', sender: 'bot' }]);
      }
    } else {
      setMessages(prev => [...prev, { text: 'Anh/chị vui lòng điền đủ Họ tên, SĐT, Địa chỉ nha!', sender: 'bot' }]);
    }
  }, [customerInfo, cartItems, paymentMethod]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(true);
  };

  if (isMinimized && !isOpen) {
    return <div className="chatbox-toggle" onClick={handleToggle}>💬 {cartItems.length > 0 && <span className="cart-badge">{cartItems.length}</span>}</div>;
  }

  if (!isOpen) return null;

  return (
    <div className="chatbox-container">
      <div className="chatbox-header">
        <img src="https://mobilecity.vn/public/assets/images/logo.png" alt="Logo" className="chatbox-logo" />
        <h3>Mobile City</h3>
        <button onClick={handleClose} className="close-btn">×</button>
      </div>
      <div className="chatbox-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.sender}`}>
            {msg.text}
            {msg.suggestions && (
              <div className="suggestions">
                {msg.suggestions.map(product => (
                  <div key={product.product_id} className="suggestion-item">
                    <img src={product.image_url} alt={product.name} />
                    <div>
                      <p>{product.name}</p>
                      <p>{product.price} VNĐ</p>
                    </div>
                    <button onClick={() => handleAddToCart(product)}>Thêm</button>
                  </div>
                ))}
              </div>
            )}
            {msg.payment && (
              <div className="payment-options">
                {msg.payment.map(option => (
                  <button key={option.id} onClick={() => handlePaymentSelect(option)} className="payment-btn">
                    {option.name}
                  </button>
                ))}
              </div>
            )}
            {msg.qr && <img src={msg.qr} alt="QR Code" className="qr-code" />}
            {paymentMethod && paymentMethod.id === 2 && (
              <div className="info-input">
                <input
                  placeholder="Họ tên"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, name: e.target.value }))}
                />
                <input
                  placeholder="SĐT"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, phone: e.target.value }))}
                />
                <input
                  placeholder="Địa chỉ"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, address: e.target.value }))}
                />
                <button onClick={handleInfoSubmit}>Gửi</button>
              </div>
            )}
            {orderConfirmed && !inputMessage && (
              <div className="post-order">
                <button onClick={() => setMessages(prev => [...prev, { text: 'Mình muốn mua thêm!', sender: 'user' }])}>Mua thêm</button>
                <button onClick={() => setMessages(prev => [...prev, { text: 'Xem trạng thái đơn!', sender: 'user' }])}>Xem trạng thái</button>
              </div>
            )}
          </div>
        ))}
      </div>
      <div className="chatbox-input">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          placeholder="Hỏi về giá, khuyến mãi..."
        />
        <button onClick={handleSendMessage}>Gửi</button>
      </div>
    </div>
  );
};

export default Chatbox;