import cartModel from '../models/Cart.js';
const calculateCartTotal = (cart) => {
    let total = 0;
    for (const item of cart.items) {
        if (item.productId && item.productId.price) {
            total += item.productId.price * item.quantity;
        }
    }
    return total;
};



const getCart = async (req, res) => {
    // console.log("Fetching cart for user...");
    const { userId } = req.query; 
    
    if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    try {
        let cart = await cartModel.findOne({ userId }).populate('items.productId');

        if (!cart) {
            return res.json({ items: [], total: 0 });
        }

        const total = calculateCartTotal(cart);
        res.json({ items: cart.items, total });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching cart' });
    }
};

const addToCart = async (req, res) => {
    const { userId, productId, qty } = req.body;
    // console.log("addToCart called with:");
    if (!userId || !productId || !qty) {
        return res.status(400).json({ message: 'Missing required fields: userId, productId, qty' });
    }
    
    try {
        const itemIndex = 'items.' + (await cartModel.findOne({ userId }))?.items.findIndex(item => item.productId.toString() === productId);
        
        let cart;
        if (itemIndex > -1) {
            cart = await cartModel.findOneAndUpdate(
                { userId, 'items.productId': productId },
                { $inc: { 'items.$.quantity': qty } }, 
                { new: true, upsert: true } 
            ).populate('items.productId');
        } else {
            cart = await cartModel.findOneAndUpdate(
                { userId },
                { $push: { items: { productId, quantity: qty } } },
                { new: true, upsert: true }
            ).populate('items.productId');
        }

        const total = calculateCartTotal(cart);
        res.json({ items: cart.items, total });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error adding to cart' });
    }
};

const removeItem = async (req, res) => {
    const productId = req.params.id;
    const { userId } = req.body; 

    if (!userId) {
        return res.status(400).json({ message: 'User ID is required' });
    }

    try {
        const cart = await cartModel.findOneAndUpdate(
            { userId },
            { $pull: { items: { productId: productId } } }, 
            { new: true }
        ).populate('items.productId');

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const total = calculateCartTotal(cart);
        res.json({ items: cart.items, total });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error removing item' });
    }
};



 const checkout = async (req, res) => {
    const { userId, total } = req.body; 

    if (!userId) {
        return res.status(400).json({ message: 'User ID is required for checkout' });
    }

    try {
       
        const mockReceipt = {
            orderId: new Date().getTime().toString(),
            totalAmount: total,
            timestamp: new Date().toISOString(),
            status: 'Completed',
            message: 'Your order is confirmed!',
        };

        await Cart.deleteOne({ userId });

        res.json(mockReceipt);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during checkout' });
    }
};


export default { getCart, addToCart, removeItem, checkout };