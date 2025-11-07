import React, { useState } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './components/LandingPage'
import Products from './components/Products'
import Cart from './components/Cart'
import { CartProvider } from './context/CartContext'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch(currentPage) {
      case 'products':
        return <Products />;
      case 'cart':
        return <Cart />;
      case 'home':
      default:
        return <LandingPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <CartProvider>
      <div className="app">
        <Navbar onNavigate={setCurrentPage} />
        {renderPage()}
      </div>
    </CartProvider>
  )
}

export default App
