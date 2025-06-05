const { CartItem  } = require('../models');

const createCartItem =  async (cartItemData) => {
    return await CartItem.create(cartItemData)
};

const getAllCartItems = async () => {
    return await CartItem.findAll()
};

const getCartItemById = async (id) => {
    return await CartItem.findByPk(id)
};

const updateCartItem = async (id, updates) => {
    return await CartItem.update(updates, {where:{id}})
};

const deleteCartItem = async (id) => {
    return await CartItem.destroy ({ where: {id}})
}; 

module.exports = { createCartItem , getAllCartItems, getCartItemById, updateCartItem , deleteCartItem  }