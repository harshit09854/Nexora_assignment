import React from 'react'
import ProductList from '../components/ProductList.jsx';
import CartView from '../components/CartView.jsx';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const Header = () => {
   
    const { cartItems } = useCart(); 
    
   
    const itemCount = Array.isArray(cartItems) 
        ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
        : 0; 

    return (
        <header className="flex justify-between items-center p-4 bg-gray-800 text-white shadow-lg">
            <h1 className="text-2xl font-bold">Vibe Commerce</h1>
            <nav className="flex space-x-6">
                <Link to="/" className="text-lg hover:text-yellow-400 transition">
                    Products
                </Link>
                <Link to="/cart" className="text-lg hover:text-yellow-400 transition relative">
                    🛒 Cart ({itemCount})
                </Link>
            </nav>
        </header>
    );
};

const Home = () => {
  return (
    <div>
       <Router>
              {/*
                CRITICAL: We MUST render the header and routes here, 
                which will be mounted *AFTER* App wraps Layout in CartProvider
              */}
              <Header /> 
              <main className="p-4 md:p-8">
                  <Routes>
                      <Route path="/" element={<ProductList />} />
                      <Route path="/cart" element={<CartView />} />
                  </Routes>
              </main>
          </Router>
    </div>
  )
}

export default Home
