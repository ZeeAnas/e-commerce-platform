const { Brand } = require('../models');

const createBrand =  async (brandData) => {
    return await Brand.create(brandData)
};

const getAllBrands = async () => {
    return await Brand.findAll()
};

const getBrandById = async (id) => {
    return await Brand.findByPk(id)
};

const updateBrand = async (id, updates) => {
    return await Brand.update(updates, {where:{id}})
};

const deleteBrand = async (id) => {
    return await Brand.destroy ({ where: {id}})
}; 

module.exports = { createBrand, getAllBrands, getBrandById, updateBrand, deleteBrand }