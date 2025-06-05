const { User } = require('../models');

const createUser = async (userData) => {
    return await User.create(userData)
};

const getAllUsers = async () => {
    return await User.findAll()
};

const getUserById = async (id) => {
    return await User.findByPk(id)
};

const updateUser = async (id, updates) => {
    return await User.update(updates, { where: { id }})
};

const deleteUser = async(id) => {
    return await User.destroy ({ where: { id }})
}; 


module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };