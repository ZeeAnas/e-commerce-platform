const { Category } = require('../models');

const createCategory =  async (categoryData) => {
    return await Category.create(categoryData)
};

const getAllCategories = async () => {
    return await Category.findAll()
};

const getCategoryById = async (id) => {
    return await Category.findByPk(id)
};

const updateCategory = async (id, updates) => {
    return await Category.update(updates, {where:{id}})
};

const deleteCategory = async (id) => {
    return await Category.destroy ({ where: {id}})
}; 

module.exports = { createCategory, getAllCategories, getCategoryById, updateCategory, deleteCategory }