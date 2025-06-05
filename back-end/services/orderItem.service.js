const { OrderItem  } = require('../models');

const createOrderItem =  async (orderItemData) => {
    return await OrderItem.create(orderItemData)
};

const getAllOrderItems = async () => {
    return await OrderItem.findAll()
};

const getOrderItemById = async (id) => {
    return await OrderItem.findByPk(id)
};

const updateOrderItem = async (id, updates) => {
    return await OrderItem.update(updates, {where:{id}})
};

const deleteOrderItem = async (id) => {
    return await OrderItem.destroy ({ where: {id}})
}; 

module.exports = { createOrderItem , getAllOrderItems, getOrderItemById, updateOrderItem , deleteOrderItem  }