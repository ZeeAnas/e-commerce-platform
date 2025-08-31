const express = require('express');
const router = express.Router()

const { searchProducts } = require('../services/search.service')



router.post('/', async (req, res) => {
    try {
        const result = await searchProducts(req.body);
        return res.jsend.success ({ statuscode: 200, result })
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error({ statuscode:500, message: `Search failed ${err.message}`})
    }
});

module.exports = router; 