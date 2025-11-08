import express from 'express';
const router = express.Router();
import cartController from '../controller/cartController.js';

router.get('/', cartController.getCart);

router.post('/', cartController.addToCart);

router.delete('/:id', cartController.removeItem);

router.post('/checkout', cartController.checkout);

export default router;