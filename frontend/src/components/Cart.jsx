import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import CheckoutModal from './CheckoutModal';
import { getCart, removeFromCart, updateCartItemQty, checkout } from '../utils/api';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { updateCartCount } = useCart();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [receiptData, setReceiptData] = useState(null);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: ''
  });

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      setLoading(true);
      const data = await getCart();
      // Convert API response format to component format
      const formattedItems = data.items.map(item => ({
        id: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.qty,
        url: `https://images.unsplash.com/photo-1585386959984-a415522316e0` 
      }));
      setCartItems(formattedItems);
    } catch (error) {
      console.error('Failed to load cart:', error.response.data.error);
      toast.error(error.response.data.error || error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const updateQuantity = async (id, action) => {
    try {
      // Call API to update quantity
      const data = await updateCartItemQty(id, action);
      
      // Update local state with response from server
      const formattedItems = data.items.map(item => ({
        id: item.productId,
        name: item.name,
        price: item.price,
        quantity: item.qty,
        url: `https://images.unsplash.com/photo-1585386959984-a415522316e0`
      }));
      setCartItems(formattedItems);
      
      // Optional: show success toast (can be removed if too frequent)
      // toast.success('Quantity updated');
    } catch (error) {
      console.error('Failed to update quantity:', error);
      toast.error('Failed to update quantity. Please try again.');
      // Reload cart to sync with server state
      loadCart();
    }
  };

  const removeItem = async (id) => {
    try {
      await removeFromCart(id);
      setCartItems(cartItems.filter(item => item.id !== id));
      await updateCartCount();
      toast.success('Item removed from cart');
    } catch (error) {
      console.error('Failed to remove item:', error);
      toast.error('Failed to remove item. Please try again.');
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    
    try {
      // Prepare cart items for checkout API
      const checkoutItems = cartItems.map(item => ({
        productId: item.id,
        qty: item.quantity
      }));

      // Call checkout API
      const response = await checkout(checkoutItems);
      
      // Add customer info to receipt
      const receiptWithCustomer = {
        receipt: {
          ...response.receipt,
          customer: {
            name: customerInfo.name,
            email: customerInfo.email
          }
        }
      };

      setReceiptData(receiptWithCustomer);
      setShowCheckoutModal(true);
      toast.success('Order placed successfully!');
    } catch (error) {
      console.error('Checkout failed:', error);
      if (error.response?.status === 404) {
        toast.error('Some products are no longer available.');
      } else if (error.response?.status === 400) {
        toast.error('Invalid cart items. Please check your cart.');
      } else {
        toast.error('Checkout failed. Please try again.');
      }
    }
  };

  const handleCloseModal = () => {
    setShowCheckoutModal(false);
    // Clear cart after successful checkout
    setCartItems([]);
    setCustomerInfo({ name: '', email: '' });
    updateCartCount();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  if (loading) {
    return (
      <div className="cart-page">
        <div className="cart-container">
          <div className="loading-cart">
            <div className="spinner"></div>
            <p>Loading cart...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some products to get started!</p>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items-section">
              <h2 className="section-heading">Cart Items ({cartItems.length})</h2>
              
              <div className="cart-items-list">
                {cartItems.map((item) => (
                  <div key={item.id} className="cart-item-card">
                    <div className="cart-item-image">
                      <img src={`${item.url}?w=150&h=150&fit=crop`} alt={item.name} />
                    </div>
                    
                    <div className="cart-item-details">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <p className="cart-item-price">{formatPrice(item.price)}</p>
                      
                      <div className="quantity-controls">
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 'decrement')}
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="quantity-display">{item.quantity}</span>
                        <button 
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, 'increment')}
                        >
                          +
                        </button>
                      </div>
                    </div>
                    
                    <div className="cart-item-total">
                      <p className="item-total-price">{formatPrice(item.price * item.quantity)}</p>
                      <button 
                        className="remove-btn"
                        onClick={() => removeItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="cart-summary-section">
              <div className="cart-summary-card">
                <h2 className="summary-title">Order Summary</h2>
                
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>{formatPrice(calculateTotal())}</span>
                  </div>
                  <div className="summary-row">
                    <span>Shipping:</span>
                    <span className="free-text">FREE</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>{formatPrice(0)}</span>
                  </div>
                  <div className="summary-divider"></div>
                  <div className="summary-row summary-total">
                    <span>Total:</span>
                    <span>{formatPrice(calculateTotal())}</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="checkout-form">
                  <h3 className="form-heading">Customer Information</h3>
                  
                  <div className="form-field">
                    <label htmlFor="cart-name">Full Name</label>
                    <input
                      type="text"
                      id="cart-name"
                      value={customerInfo.name}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="cart-email">Email Address</label>
                    <input
                      type="email"
                      id="cart-email"
                      value={customerInfo.email}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <button type="submit" className="checkout-btn">
                    Proceed to Checkout
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      {showCheckoutModal && receiptData && (
        <CheckoutModal 
          receipt={receiptData.receipt} 
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Cart;
