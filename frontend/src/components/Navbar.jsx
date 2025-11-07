import React, { useState, useEffect } from 'react';
import Login from './Login';
import Register from './Register';
import { useCart } from '../context/CartContext';
import { isUserSignedIn, getCurrentUser, logoutUser } from '../utils/api';
import './Navbar.css';
import { toast } from 'react-toastify';
const Navbar = ({ onNavigate }) => {
  const { cartCount } = useCart();
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    const signedIn = isUserSignedIn();
    setIsLoggedIn(signedIn);
    if (signedIn) {
      const currentUser = getCurrentUser();
      setUser(currentUser);
    }
  };

  const handleLoginSuccess = () => {
    checkAuthStatus();
    handleCloseModals();
  };

  const handleLoginClick = () => {
    setShowLogin(true);
    setShowRegister(false);
  };

  const handleSwitchToRegister = () => {
    setShowLogin(false);
    setShowRegister(true);
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
    setShowLogin(true);
  };

  const handleCloseModals = () => {
    setShowLogin(false);
    setShowRegister(false);
  };

  const handleLogout = async () => {
    try {
        await logoutUser();
        setIsLoggedIn(false);
        setUser(null);
        toast.success('Logged out successfully');
        setShowProfileDropdown(false);
        if (onNavigate) {
          onNavigate('home');
        }
    } catch (error) {
        console.error("Error logging out user:", error);
        toast.error(error.response?.data?.error || 'Logout failed. Please try again.');
    }
  };

  const toggleProfileDropdown = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const getUserInitial = () => {
    if (user?.name) {
      return user.name.charAt(0).toUpperCase();
    }
    if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  const handleNavClick = (page, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
    }
  };

  const handleCartClick = () => {
    if (onNavigate) {
      onNavigate('cart');
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          <div className="navbar-logo" onClick={(e) => handleNavClick('home', e)}>
            <h2>Vibe Commerce</h2>
          </div>
          
          <ul className="navbar-menu">
            <li><a href="#home" onClick={(e) => handleNavClick('home', e)}>Home</a></li>
            <li><a href="#products" onClick={(e) => handleNavClick('products', e)}>Products</a></li>
            <li><a href="#about" onClick={(e) => toast.info('not created yet',e)}>About</a></li>
         
          </ul>
          
          <div className="navbar-actions">
            <button className="cart-button" onClick={handleCartClick}>
              <span className="cart-icon">🛒</span>
              <span className="cart-count">{cartCount}</span>
            </button>
            
            {isLoggedIn ? (
              <div className="profile-dropdown-container">
                <button className="profile-button" onClick={toggleProfileDropdown}>
                  <span className="profile-avatar">{getUserInitial()}</span>
                 
                  <span className="profile-name">{user?.username || 'User'}</span>
                  <span className="dropdown-arrow">▼</span>
                </button>
                
                {showProfileDropdown && (
                  <div className="profile-dropdown">
                    <div className="dropdown-header">
                      <div className="dropdown-avatar">{getUserInitial()}</div>
                      <div className="dropdown-info">
                        <p className="dropdown-name">{user?.username || 'User'}</p>
                        <p className="dropdown-email">{user?.gmail}</p>
                      </div>
                    </div>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item" onClick={() => {
                      setShowProfileDropdown(false);
                      if (onNavigate) onNavigate('profile');
                    }}>
                      <span className="dropdown-icon">👤</span>
                      My Profile
                    </button>
                    <button className="dropdown-item" onClick={() => {
                      setShowProfileDropdown(false);
                      if (onNavigate) onNavigate('cart');
                    }}>
                      <span className="dropdown-icon">🛒</span>
                      My Orders
                    </button>
                    <div className="dropdown-divider"></div>
                    <button className="dropdown-item logout-item" onClick={handleLogout}>
                      <span className="dropdown-icon">🚪</span>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button className="login-button" onClick={handleLoginClick}>Login</button>
            )}
          </div>
        </div>
      </nav>

      {showLogin && (
        <Login 
          onClose={handleCloseModals} 
          onSwitchToRegister={handleSwitchToRegister}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showRegister && (
        <Register 
          onClose={handleCloseModals} 
          onSwitchToLogin={handleSwitchToLogin}
        />
      )}
    </>
  );
};

export default Navbar;
