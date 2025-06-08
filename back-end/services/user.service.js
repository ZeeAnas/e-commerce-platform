const { User, Role } = require('../models');

const createUser = async (userData) => {
    return await User.create(userData)
};

const getAllUsers = async () => {
    return await User.findAll({
        attributes: [
            'id',
            'username',
            'firstname',
            'lastname',
            'email', 
            'role_id'
        ],
        include: [
            {
                model:Role,
                as: 'role',
                attributes: ['id', 'name']
            }
        ]
    })
};

const getUserById = async (id) => {
    return await User.findByPk(id)({
        attributes: [
            'id',
            'username',
            'firstname',
            'lastname',
            'email', 
            'role_id'
        ],
        include: [
            {
                model:Role,
                as: 'role',
                attributes: ['id', 'name']
            }
        ]
    })
};

const updateUser = async (id, updates) => {
    return await User.update(updates, { where: { id }})
};

const deleteUser = async(id) => {
    return await User.destroy ({ where: { id }})
}; 


module.exports = { createUser, getAllUsers, getUserById, updateUser, deleteUser };