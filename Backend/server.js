import productRoutes from './Routes/productRoute.js';
import cartRoutes from './Routes/cartRoutes.js';
// /backend/server.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';


// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
// Middleware
app.use(cors()); // Allows frontend to make requests
app.use(express.json()); // Allows parsing of JSON request body

const corsOptions = {
  origin: [
    "http://localhost:5174",
  ],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
};
app.use(cors(corsOptions));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

// Simple default route
app.get('/', (req, res) => {
    res.send('Vibe Commerce Backend Running');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));