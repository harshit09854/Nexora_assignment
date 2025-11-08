// /backend/controllers/productController.js
import productModel from '../models/Product.js';

// Mock data to seed the database
const mockProducts = [
    { name: "Wireless Headphones", price: 49.99, description: "Noise-cancelling, 20h battery." },
    { name: "Mechanical Keyboard", price: 120.50, description: "RGB lighting, tactile switches." },
    { name: "4K Monitor 27 inch", price: 349.00, description: "IPS panel, 144hz refresh rate." },
    { name: "Ergonomic Mouse", price: 25.99, description: "8-button programmable comfort." },
    { name: "Webcam Full HD", price: 65.00, description: "Built-in mic, privacy shutter." },
    { name: "Laptop Stand", price: 35.00, description: "Adjustable height and angle." },
    { name: "USB-C Hub", price: 19.99, description: "7-in-1 port expansion." },
];

const getProducts = async (req, res) => {
    try {
        console.log("Fetching products...");
        let products = await  productModel.find({});
         
        if (products.length === 0) {
            products = await productModel.insertMany(mockProducts);
            console.log("Database seeded with mock products.");
        }
        console.log("Products retrieved successfully.");
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching products' });
    }
};

export default { getProducts };