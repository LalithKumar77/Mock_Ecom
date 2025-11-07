import express from 'express';
import { getCart, addToCart, removeFromCart, updateCartItemQty, checkout } from '../controllers/cartController.js';
import  verifyTokens  from '../middlewares/authMiddleware.js';
const router = express.Router();

// GET /api/cart
router.get('/', verifyTokens, getCart);

// POST /api/cart  { productId, qty }
router.post('/', verifyTokens, addToCart);

// PATCH /api/cart/:id  { action: 'increment' | 'decrement' } or { qty: number }
router.patch('/:id', verifyTokens, updateCartItemQty);

// DELETE /api/cart/:id  (item id)
router.delete('/:id', verifyTokens, removeFromCart);

// POST /api/cart/checkout  { cartItems? }
router.post('/checkout', verifyTokens, checkout);

export default router;