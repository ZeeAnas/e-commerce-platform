const express = require('express');
const router = express.Router();
const { Membership } = require('../models')

router.get('/', async (req, res) => {
    try {
        const memberhsips = await Membership.findAll()
        return res.jsend.success({ statuscode:200, result: memberhsips })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to load membership'})
        
    }
})

module.exports = router 