const express = require('express');
const router = express.Router()
const auth = require('../middleware/auth');
const { isMember } = require ('../middleware/authorization');
const cartService = require('../services/cart.service');
const orderService = require('../services/order.service');
const { Product, OrderItem } = require('../models');

// Applying jsend and JWT auth too all /cart routes
// Only authenticated user with role memmber may access htese endpoints

router.use(auth);
router.use(isMember);

/**
 * GET/cart
 * Retrieve the current user's cart items with product data
 */
router.get('/', async (req, res) => {
    try {
        const cart = await cartService.getOrCreateCart(req.user.id)

        const items = await cartService.getAllCartItems({
            where : { cart_id: cart.id },
            include: { model: Product, as: 'product' }
        });
        return res.status(200).jsend.success({ statuscode:200, result: items });
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to fetch cart items'})
    }
});

router.post('/', async (req, res) => {
    try {
        const userId = req.user.id;
        const { productId, quantity = 1 } = req.body
        // Add to cart and throw error if not found or not enogh stock
        const item = await cartService.addToCart(userId, productId, quantity);
        return res.status(201).jsend.success ({ statuscode: 201, result: item});
    } catch (err) {
        console.error(err)
        const isStockError = err.message.includes('stock');
        return res.status(isStockError ? 400 : 500).jsend.fail({ statuscode: isStockError ? 400 : 500, message: err.message})
    }
});

/**
 * POST/cart/chekout/now
 * Checkout the user's current cart, creating and order with In progress status
 */
router.post('/checkout/now', async (req, res) => {
    try {
        const userId = req.user.id;
        const { shippingAdress } = req.body;
        if(!shippingAdress) {
            return res.status(422).jsend.fail({ statuscode: 422, message: 'Missing shippingAdress'})

        }
        // Performing checkout
        const order = await cartService.checkout(userId, req.user.totalPurchased,shippingAdress);
        // Re-fetching the full order
        const fullOrder = await orderService.getOrderById(order.id, {
            include : [
                {
                    model: OrderItem,
                    as: 'orderItems',
                    include: { model: Product, as: 'product' }
                }
            ]
        });
        return res.status(201).jsend.success({ statuscode: 201, result: fullOrder });
    } catch (err) {
        console.error(err)
        const isClientError = 
           err.message.includes('stock') || err.message.includes('Cart is empty') || err.message.includes('No cart found');
        return res.status(isClientError ? 400 : 500).jsend.error({ statuscode: isClientError ? 400 : 500, message: err.message })
    }
})

module.exports = router;

