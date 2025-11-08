import React, { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';

const CheckoutModal = ({ onClose }) => {
    const { checkout, cartTotal } = useCart();
    const [formData, setFormData] = useState({ name: '', email: '' });
    const [receipt, setReceipt] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        if (!formData.name || !formData.email) {
            setError('Please fill in both name and email.');
            setLoading(false);
            return;
        }

        try {
            const receiptData = await checkout();
            setReceipt(receiptData);
        } catch (err) {
            setError(err.message || 'An error occurred during checkout.');
        } finally {
            setLoading(false);
        }
    };

    if (receipt) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm text-center">
                    <h3 className="text-2xl font-bold mb-4 text-green-600">✅ Order Confirmed!</h3>
                    <p className="mb-2">Thank you, **{formData.name}**!</p>
                    <div className="border-t pt-4 mt-4 text-left">
                        <p className="text-gray-600">Order ID: <strong className="float-right">{receipt.orderId}</strong></p>
                        <p className="text-lg font-semibold">Total Paid: <span className="text-green-600 float-right">${receipt.totalAmount.toFixed(2)}</span></p>
                        <p className="text-sm text-gray-500 mt-2">Timestamp: {new Date(receipt.timestamp).toLocaleString()}</p>
                    </div>
                    
                    <button onClick={onClose} className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition mt-6">
                        Close
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm">
                <h3 className="text-2xl font-bold mb-4">Checkout Details</h3>
                <p className="mb-6 text-xl font-medium">Cart Total: **${cartTotal.toFixed(2)}**</p>
                
                <form onSubmit={handleSubmit}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Name:</label>
                    <input 
                        type="text" 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        required 
                        className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:ring-yellow-500 focus:border-yellow-500" 
                    />

                    <label className="block text-sm font-medium text-gray-700 mb-1">Email:</label>
                    <input 
                        type="email" 
                        name="email" 
                        value={formData.email} 
                        onChange={handleChange} 
                        required 
                        className="w-full p-2 border border-gray-300 rounded-lg mb-4 focus:ring-yellow-500 focus:border-yellow-500" 
                    />

                    {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

                    <button 
                        type="submit" 
                        disabled={loading} 
                        className={`w-full font-bold py-3 rounded-lg transition shadow-md ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'}`}
                    >
                        {loading ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
                    </button>
                </form>
                <button onClick={onClose} className="w-full bg-gray-500 text-white font-semibold py-3 rounded-lg hover:bg-gray-600 transition mt-3">
                    Cancel
                </button>
            </div>
        </div>
    );
};

export default CheckoutModal;