import React from 'react';
import './LandingPage.css';

const LandingPage = ({ onNavigate }) => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="brand-highlight">Vibe Commerce</span>
          </h1>
          <p className="hero-subtitle">
            Discover amazing products at unbeatable prices. Shop the latest trends and elevate your lifestyle.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => onNavigate && onNavigate('products')}>Shop Now</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-image-placeholder">
            <span className="hero-placeholder-icon">🛍️</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Fast Delivery</h3>
            <p>Get your orders delivered quickly and safely to your doorstep</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💳</div>
            <h3>Secure Payment</h3>
            <p>Shop with confidence using our secure payment gateway</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎁</div>
            <h3>Best Deals</h3>
            <p>Exclusive offers and discounts on premium products</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>24/7 Support</h3>
            <p>Our customer service team is always here to help you</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Start Shopping?</h2>
          <p>Join thousands of happy customers and discover amazing deals today!</p>
          <button className="cta-button" onClick={() => onNavigate && onNavigate('products')}>Get Started</button>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
