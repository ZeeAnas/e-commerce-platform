const express = require('express');
const router = express.Router();

const {  OrderItem, Product } = require('../models');
const authToke = require('../middleware/auth')
const { isMember, isAdmin } = require('../middleware/authorization');
const orderService = require('../services/order.service');


router.use(authToke);

/**
 * GET/orders
 * for members only all orders belonging to the authenticated user
 */
router.get('/get', isMember, async(req, res) => {
    try {
        const userId = req.user.id;

        //fetching orders with their items and product details
        const orders = await orderService.getUserOrders(userId);
        return res.status(200).jsend.success({ statuscode: 200, result: orders })
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to fetch orders'})
    }
});

/**
 * GET/orders/:id
 * for members only view a single order ID if it belongs them
 */
router.get('/:id', isMember, async (req, res) => {
    try {
        const userId = req.user.id
        const orderId = parseInt (req.params.id, 10);
        const order = await orderService.getOrderById(orderId, {
            include: [
                {
                    model: OrderItem, 
                    as: 'orderItems', 
                    include : { model: Product, as: 'product'}
                }
            ]
        });
        if(!order || order.user_id !== userId) {
            return res.status(404).jsend.fail({ statuscode: 404, message: 'Order not found' })
        }
        
        return res.status(200).jsend.success({ statuscode: 200, result: order })
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode:500, message: 'Failed to fetch orders' })
    }
});

/**
 * PATCH/orders/:id/status
 * for admin only can update order s status (In progress, Ordered, Completed)
 */
router.patch('/:id/status', isAdmin, async(req,res) => {
    try {
        const orderId = parseInt(req.params.id, 10)
        const { status } = req.body
        const valid_statuses = ['In progress', 'Ordered', 'Completed']
        if(!valid_statuses.includes(status)) {
            return res.status(422).jsend.fail({ statuscode: 422, message: `Status must be one of: ${valid_statuses.join(', ')}` })
        }
        const[updatedCount] = await orderService.updateOrderStatus(orderId, status)
        if(updatedCount === 0) {
            return res.status(404).jsend.fail ({ statuscode: 404, message: 'Order not found' })
        }
        // Return the updated order
        const updatedOrder = await orderService.getOrderById(orderId);
        return res.status(200).jsend.success({ statuscode: 200, result: updatedOrder })
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to update order status' })
        
    }
})
module.exports = router; 