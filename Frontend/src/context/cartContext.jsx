import React, { createContext, useState, useEffect, useContext } from 'react';
import { v4 as uuidv4 } from 'uuid';
import axiosInstance from '../api/axiosInstance.js';

const cartContext = createContext();
const getMockUserId = () => {
    let userId = localStorage.getItem('mockUserId');
    if (!userId) {
        userId = uuidv4();
        localStorage.setItem('mockUserId', userId);
    }
    return userId;
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [cartTotal, setCartTotal] = useState(0);
    const [loading, setLoading] = useState(false);
    const mockUserId = getMockUserId();

    const updateCartState = (data) => {
        setCartItems(data.items);
        setCartTotal(data.total);
    };

    const fetchCart = async () => {
        setLoading(true);
        try {
            const response = await axiosInstance.get('/cart', {
                params: { userId: mockUserId }
            });
            updateCartState(response.data);
        } catch (err) {
            console.error("Error fetching cart:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const addToCart = async (productId, quantity = 1) => {
        try {
            const response = await axiosInstance.post('/cart', { 
                userId: mockUserId, 
                productId, 
                qty: quantity 
            });
            updateCartState(response.data);
        } catch (err) {
            alert('Failed to add item to cart. Check console.');
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const response = await axiosInstance.delete(`cart/${productId}`, {
                data: { userId: mockUserId }
            });
            updateCartState(response.data);
        } catch (err) {
            alert('Failed to remove item from cart. Check console.');
        }
    };

    const checkout = async () => {
        try {
            const response = await axiosInstance.post('cart/checkout', {
                userId: mockUserId,
                total: cartTotal,
            });
            setCartItems([]);
            setCartTotal(0);
            localStorage.removeItem('mockUserId'); 
            return response.data;
        } catch (err) {
            alert('Checkout failed. Check console.');
            throw err;
        }
    };

    const value = {
        cartItems,
        cartTotal,
        loading,
        mockUserId,
        fetchCart,
        addToCart,
        removeFromCart,
        checkout,
    };

    return <cartContext.Provider value={value}>{children}</cartContext.Provider>;
};

export const useCart = () => {
    return useContext(cartContext);
};