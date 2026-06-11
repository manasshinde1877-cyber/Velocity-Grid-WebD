import React, { useState } from 'react';
import './Shopping.css';

const Shopping = () => {
  const [cart, setCart] = useState([]);
  const [showCheckoutSuccess, setShowCheckoutSuccess] = useState(false);

  const products = [
    { 
      id: 1, 
      team: 'Mercedes-AMG Petronas', 
      name: '2024 Official Team Jersey', 
      price: 85.00, 
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLpTjdfTDTjbVOxsKnYKZXW-E5TqCCp4tO-Q&s' 
    },
    { 
      id: 2, 
      team: 'Aston Martin Aramco', 
      name: '2024 Team Polo', 
      price: 90.00, 
      img: 'https://shop.astonmartinf1.com/dw/image/v2/BDWJ_PRD/on/demandware.static/-/Sites-master-catalog/default/dwc9f99862/images/large/701229255002_mp_03_AMF1.jpg?sw=800&sh=800&sm=fit' 
    },
    { 
      id: 3, 
      team: 'Oracle Red Bull Racing', 
      name: '2024 Championship Tee', 
      price: 75.00, 
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWLq82L9Qrs-OadzURmMARxZewXTvQZMAIFw&s' 
    },
    { 
      id: 4, 
      team: 'Scuderia Ferrari', 
      name: '2024 Tifosi Edition', 
      price: 80.00, 
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEjuOTIxA00_xrxRfzY4vvKY9-kA0oJQ7qfw&s' 
    },
    { 
      id: 5, 
      team: 'McLaren F1 Team', 
      name: 'Papaya 2024 Jersey', 
      price: 88.00, 
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqrZlHNRH-JplXlK5F2qtAnrZTj5P4wZBFFw&s' 
    },
    { 
      id: 6, 
      team: 'Alpine F1 Team', 
      name: '2024 Blue Strike Shirt', 
      price: 70.00, 
      img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQiiKio6mmfxPlZoDxNxvdyifyQAMaQ-sVADg&s' 
    },
  ];

  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, change) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === productId) {
          const newQty = item.quantity + change;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0).toFixed(2);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    // Get user email from local storage
    const user = JSON.parse(localStorage.getItem('user'));
    const userEmail = user ? user.email : 'guest@velocitygrid.com';

    // Build items description
    const itemsDescription = cart
      .map((item) => `${item.quantity}x ${item.name} (${item.team})`)
      .join(', ');

    const orderData = {
      userEmail,
      itemsDescription,
      totalPrice: parseFloat(calculateTotal()),
    };

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        setShowCheckoutSuccess(true);
        setCart([]);
        setTimeout(() => {
          setShowCheckoutSuccess(false);
        }, 3000);
      } else {
        alert('Failed to place order. Please try again.');
      }
    } catch (error) {
      console.error('Error checking out:', error);
      alert('Error connecting to the backend server.');
    }
  };

  return (
    <div className="shopping-page fade-in-up">
      <h1 className="page-title">F1 Official Team Merch</h1>
      
      <div className="shopping-layout">
        {/* Products Grid */}
        <div className="products-section">
          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-img-wrapper">
                  <img src={product.img} alt={product.name} />
                  <div className="product-team-label">{product.team}</div>
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-price">${product.price.toFixed(2)}</p>
                  <button className="btn-primary buy-btn" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Cart */}
        <div className="cart-section">
          <div className="cart-box">
            <h2>Your Shopping Cart</h2>
            {cart.length === 0 ? (
              <p className="empty-cart-msg">Your cart is empty. Fuel up by adding some merch!</p>
            ) : (
              <div className="cart-items-container">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={item.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <h4>{item.name}</h4>
                      <p className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</p>
                      <div className="quantity-controls">
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                        <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="cart-total-box">
                  <div className="total-row">
                    <span>Total:</span>
                    <span className="total-val">${calculateTotal()}</span>
                  </div>
                  <button className="btn-primary checkout-btn" onClick={handleCheckout}>
                    Checkout Order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showCheckoutSuccess && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="success-icon">✓</div>
            <h3>Order Placed!</h3>
            <p>Your order details have been securely recorded in the backend database.</p>
            <p>Check MySQL `shop_orders` table to view it!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Shopping;
