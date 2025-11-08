import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import CartItem from './CartItem.jsx';
import CheckoutModal from './CheckoutModel.jsx';

const CartView = () => {
    const { cartItems, cartTotal, loading } = useCart();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (loading) return <div className="text-center p-10"><h2 className="text-xl font-semibold">Loading Cart...</h2></div>;

    return (
        <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg p-6">
            <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">🛍️ Your Cart</h2>
            
            {cartItems.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-xl text-gray-500">Your shopping cart is empty.</p>
                </div>
            ) : (
                <>
                    <div className="divide-y divide-gray-100">
                        {cartItems.map(item => (
                            <CartItem key={item.productId._id} item={item} />
                        ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-200 flex justify-end items-center">
                        <div className="w-full md:w-1/2">
                            <h3 className="text-2xl font-bold mb-4 text-right">
                                Total: <span className="text-blue-600">${cartTotal.toFixed(2)}</span>
                            </h3>
                            <button 
                                onClick={() => setIsModalOpen(true)}
                                className="w-full bg-yellow-500 text-gray-900 font-bold py-3 rounded-lg hover:bg-yellow-600 transition duration-200 shadow-md"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </div>
                </>
            )}

            {isModalOpen && (
                <CheckoutModal 
                    onClose={() => setIsModalOpen(false)} 
                />
            )}
        </div>
    );
};

export default CartView;