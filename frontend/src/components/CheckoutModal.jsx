import React from 'react';
import './CheckoutModal.css';

const CheckoutModal = ({ receipt, onClose }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  };
 
  return (
    <div className="checkout-modal-overlay" onClick={onClose}>
      <div className="checkout-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>×</button>
        
        <div className="receipt-header">
          <div className="success-icon">✓</div>
          <h2 className="receipt-title">Order Successful!</h2>
          <p className="receipt-subtitle">Thank you for your purchase</p>
        </div>

        <div className="receipt-body">
          <div className="receipt-info">
            <div className="info-row">
              <span className="info-label">Order Date:</span>
              <span className="info-value">{formatDate(receipt.timestamp)}</span>
            </div>
            {receipt.customer && (
              <>
                <div className="info-row">
                  <span className="info-label">Customer:</span>
                  <span className="info-value">{receipt.customer.name}</span>
                </div>
                <div className="info-row">
                  <span className="info-label">Email:</span>
                  <span className="info-value">{receipt.customer.email}</span>
                </div>
              </>
            )}
          </div>

          <div className="receipt-divider-line"></div>

          <div className="receipt-items">
            <h3 className="items-heading">Order Items</h3>
            {receipt.items.map((item, index) => (
              <div key={index} className="receipt-item-row">
                <div className="item-info">
                  <span className="item-name">{item.name}</span>
                  <span className="item-quantity">Qty: {item.qty}</span>
                </div>
                <div className="item-pricing">
                  <span className="item-unit-price">{formatPrice(item.price)} each</span>
                  <span className="item-total">{formatPrice(item.price * item.qty)}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="receipt-divider-line"></div>

          <div className="receipt-total-section">
            <div className="total-row">
              <span className="total-label">Total Amount:</span>
              <span className="total-amount">{formatPrice(receipt.total)}</span>
            </div>
          </div>
        </div>

        <div className="receipt-footer">
          <p className="footer-message">A confirmation email has been sent to your email address.</p>
          <button className="done-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
