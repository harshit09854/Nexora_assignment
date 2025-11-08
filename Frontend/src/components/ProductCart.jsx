import React from 'react';
import { useCart } from '../context/CartContext.jsx';
const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    

    const handleAddToCart = () => {
        addToCart(product._id, 1);
    };

    return (
        <div className="border border-gray-200 rounded-lg p-4 m-3 shadow-md flex flex-col items-center max-w-sm hover:shadow-xl transition duration-300">
           
            
            <h3 className="text-xl font-semibold mb-1 truncate w-full text-center">{product.name}</h3>
            <p className="text-blue-600 font-bold mb-3">${product.price.toFixed(2)}</p>
            <p className="text-gray-600 text-sm text-center mb-4 h-10 overflow-hidden">{product.description}</p>
            
            <button 
                onClick={handleAddToCart} 
                className="bg-green-600 text-white font-medium py-2 px-4 rounded hover:bg-green-700 transition w-full"
            >
                Add to Cart
            </button>
        </div>
    );
};

export default ProductCard;