import React from "react";
import { useCart } from "../context/CartContext.jsx";

const CartItem = ({ item }) => {
  const { removeFromCart, addToCart } = useCart();
  const product = item.productId;
  const itemSubtotal = product.price * item.quantity;

  const handleUpdateQuantity = (change) => {
    if (item.quantity + change <= 0) {
      removeFromCart(product._id);
    } else {
      addToCart(product._id, change);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b border-gray-200">
      <div className="flex items-center space-x-4 w-full sm:w-1/2 mb-3 sm:mb-0">
       
        <div>
          <h4 className="font-semibold text-lg">{product.name}</h4>
          <p className="text-gray-500">${product.price.toFixed(2)} each</p>
        </div>
      </div>

      {/* Controls and Subtotal */}
      <div className="flex items-center space-x-4 sm:space-x-6 w-full sm:w-auto justify-end">
        {/* Quantity Controls */}
        <div className="flex items-center border border-gray-300 rounded">
          <button
            onClick={() => handleUpdateQuantity(-1)}
            className="p-2 text-gray-600 hover:bg-gray-100 transition disabled:opacity-50"
            disabled={item.quantity <= 1}
          >
            -
          </button>
          <span className="px-3 font-medium">{item.quantity}</span>
          <button
            onClick={() => handleUpdateQuantity(1)}
            className="p-2 text-gray-600 hover:bg-gray-100 transition"
          >
            +
          </button>
        </div>

        {/* Subtotal */}
        <div className="font-bold w-20 text-right">
          ${itemSubtotal.toFixed(2)}
        </div>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(product._id)}
          className="text-red-500 hover:text-red-700 transition"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

export default CartItem;
