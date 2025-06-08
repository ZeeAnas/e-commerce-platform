const express = require('express');
const router = express.Router();
const productService = require('../services/product.service');
const { sequelize } = require('../models');
const { isAdmin } = require('../middleware/authorization')
const authToke = require('../middleware/auth')



router.use(authToke)

/*GET all products
 Admins can seel all products
 Users see only non-deleted products
*/
router.get('/', async (req, res) => {
    try {
        const categories = await sequelize.query (
            `SELECT id, name FROM categories ORDER BY name`, {type: sequelize.QueryTypes.SELECT}
        )
        const brands = await sequelize.query (
            `SELECT id, name FROM brands ORDER BY name`, { type: sequelize.QueryTypes.SELECT}
        )
        if (req.user && req.user.role === 'admin') {
            const all = await productService.getAllProducts();
            return res.jsend.success({ statuscode: 200, result: all })
        };

        // filtering out deleted
        const rows = await sequelize.query(
            `
        SELECT 
        p.id,
        p.name,
        p.description,
        p.unitprice AS unitprice,
        p.created_at AS date_added,
        p.imgurl AS imgurl,
        p.quantity,
        p.is_deleted,
        b.name AS brand,
        c.name as category
        FROM products p
        JOIN brands b ON p.brand_id = b.id
        JOIN categories c ON p.category_id = c.id
        WHERE p.is_deleted = false
        ORDER BY p.id;
        `,
            { type: sequelize.QueryTypes.SELECT }
        )
        return res.jsend.success({ statuscode: 200, result: rows })

    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode: 500, message: err.message })
    }
});

// POST /products
// creating new product for admin only
router.post('/', isAdmin, async (req, res) => {
    try {
        const newProduct = await productService.createProduct(req.body)
        return res.status(201).jsend.success({ statuscode: 201, result: newProduct })
    } catch (err) {
        console.error(err)
        return res.status(400).jsend.error({ statuscode: 400, message: err.message })

    }
});
router.get('/:id', isAdmin, async(req,res) => {
    try {
        const id = req.params.id
        const product = await productService.getProductById(id)
        if(!product) {
            return res.status(404).jsend.fail({ statuscode: 404, message:'No product found with that id' })
        }
        return res.jsend.success ({ statuscode: 200, result: product })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error ({ statuscode: 500, message: 'Server error fetching product'})
        
    }
})

// PUT /products/:id
// updating product for admin only 
router.put('/:id', isAdmin, async(req,res) => {
    try {
        const [count] = await productService.updateProduct(req.params.id, req.body);
        if(count === 0) {
            return res.status(404).jsend.fail ({ statuscode: 404, message: `No product was found with id=${req.params.id}`})
        }
        const updatedProduct = await productService.getProductById(req.params.id);
        return res.jsend.success ({ statuscode:200, result: updatedProduct })
    } catch (err) {
        console.error(err)
        return res.status(400).jsend.error({ statuscode:400, message: err.message})
        
    }
});

// DELETE /products/:id
// soft deleting product for admin only
router.delete('/:id', isAdmin, async (req, res) => {
    try {
        const [count] = await productService.updateProduct(req.params.id, {is_deleted:true});
        if(count === 0) {
            return res.status(404).jsend.fail({ statuscode: 404, message: `No product was found with id=${req.params.id}`})
        }
        return res.jsend.success({ statuscode: 200, message: `Product ${req.params.id} has been soft deleted`})
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode:500, message: err.message})
    }
});



module.exports = router;