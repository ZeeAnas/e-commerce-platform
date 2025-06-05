const { raw } = require('express');
const { sequelize } = require('../models');
const { QueryTypes } = require('sequelize');

async function searchProducts({name, category, brand}) {
    let rawSql = `
    SELECT
    p.id,
    p.name,
    p.description,
    p.unitprice,
    p.date_added,
    p.imgurl,
    p.quantity,
    p.category_id,
    p.brand_id,
    c.name AS category_name,
    b.name AS brand_name
    FROM products AS p
    JOIN categories AS c On p.category_id = c.id
    JOIN brands as b ON p.brand_id = b.id
    WHERE 1=1
    `;

   const replacements = {};

   if(name && name.trim() !== '') {
      rawSql += ` AND p.name LIKE :name`
      replacements.name = `%${name.trim()}%`
   }

   
   if(category && category.trim() !== '') {
      rawSql += ` AND c.name LIKE :category`
      replacements.category = category.trim()
   }

   
   if(brand && brand.trim() !== '') {
      rawSql += ` AND b.name LIKE :brand`
      replacements.brand = brand.trim()
   }

   // if no filters provided, return zero products
   if(Object.keys(replacements).length === 0) {
    return { count: 0, items: []}
   }

   const items = await sequelize.query(rawSql, {
    replacements, type: QueryTypes.SELECT
   });
   return { count: items.length, items }
}
module.exports = { searchProducts}