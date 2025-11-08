import React, { useState, useEffect } from 'react';
import ProductCard from './ProductCart.jsx';
import axiosInstance from '../api/axiosInstance.js';
const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axiosInstance.get('/products');
                setProducts(response.data);
                console.log()
                console.log(response.data)
                setLoading(false);
            } catch (err) {
                setError('Failed to load products.');
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) return <div className="text-center p-10"><h2 className="text-xl font-semibold">Loading Products...</h2></div>;

    if (error) return <div className="text-center p-10"><h2 className="text-xl font-semibold text-red-500">{error}</h2></div>;

    return (
        <div className="grid grid-cols-5 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-2 justify-items-center p-5">
            {products.map(product => (
                <ProductCard key={product._id} product={product} /> 
            ))}
        </div>
    );
};

export default ProductList;