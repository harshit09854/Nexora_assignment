import mongoose from 'mongoose';
const CartSchema = new mongoose.Schema({
    userId: { type: String, required: true, unique: true }, 
    items: [{
        productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
        quantity: { type: Number, default: 1, min: 1 },
    }],
});
const cartModel = mongoose.model('Cart', CartSchema)
export default cartModel;