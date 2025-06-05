const { Op } = require('sequelize');
const { Order, OrderItem, Product, User, Membership, CartItem } = require('../models');
const crypto = require('crypto');

function generateOrderNumber() {
    return crypto.randomBytes(6).toString('base64').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8)
}

// Creating a new Order
async function createOrder(data) {
    return await Order.create({
        user_id: data.user_id,
        membership_id: data.membership_id,
        total_price: data.total_price,
        order_number: data.order_number || generateOrderNumber(),
        shipping_adress: data.shipping_adress
    })
};

// Fetch a single Order by its ID
async function getOrderById(orderId) {
    return await Order.findByPk(orderId)
}

// fetch all orders for a user with items and product data
async function getUserOrders(userId) {
    return await Order.findAll({
        where: { user_id: userId}, 
        include: [
            {
                model: OrderItem, as: 'orderItems', includ: { model: Product, as: 'product' }
            }
        ],
        order: [['created_at', 'DESC']]
    })
}

//Update the status of an order 
async function updateOrderStatus(orderId, newStatus) {
    return await Order.update (
        { status: newStatus },
        { where: { id: orderId } }
    );
}



module.exports = { createOrder, getOrderById, getUserOrders, generateOrderNumber,updateOrderStatus }