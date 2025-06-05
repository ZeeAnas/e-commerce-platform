const { Product } = require('../models')

const createProduct = async (productData) => {
    return await Product.create(productData)
};

const getAllProducts = async () => {
    return await Product.findAll({
        include: [
            {model: Brand, as: 'brand'},
            {model: Category, as: 'category'}
        ]
    })
};

const getProductById = async(id) => {
    return await Product.findByPk(id)
};

const updateProduct = async(id, updates) => {
    return await Product.update(updates, {where: {id}})
};

const deleteProduct = async (id)=> {
    return await Product.destroy({ where: {id}})

}

module.exports = { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct}