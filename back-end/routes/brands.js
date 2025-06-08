const express = require('express')
const router = express.Router()
const { Brand } = require('../models')
const { isAdmin } = require('../middleware/authorization')
const authToken = require('../middleware/auth')

router.get('/', async (req, res) => {
    try {
        const allBrands = await Brand.findAll({
            attributes: ['id', 'name']
        })
        return res.jsend.success({ statuscode: 200, result: allBrands })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to load brands' })

    }
})

router.get('/:id', authToken, async (req, res) => {
    try {
        const id = req.params.id
        const brand = await Brand.findByPk(id)
        if (!brand) {
            return res.status(404).jsend.fail({ statuscode: 404, message: `No brand found with id=${id}` })
        }
        return res.jsend.success({ statuscode: 200, result: brand })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Server error fetching brand' });
    }
})
router.post('/', authToken, isAdmin, async (req, res) => {
    try {
        const { name } = req.body
        const newBrand = await Brand.create({ name })
        return res.status(201).jsend.success({ statuscode: 201, result: newBrand })
    } catch (err) {
        console.error(err);
        return res
            .status(400)
            .jsend.error({ statuscode: 400, message: err.message });
    }

})
router.put('/:id', authToken, isAdmin, async (req, res) => {
    try {
        const id = req.params.id
        const [count] = await Brand.update({ name: req.body.name }, { where: { id } })
        if (count === 0) {
            return res.status(404).jsend.fail({ statuscode: 404, message: `No brand found with id: ${id}` })
        }
        const updatedBrand = await Brand.findByPk(id)
        return res.jsend.success({ statuscode: 200, result: updatedBrand })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Server error updating brand' });
    }
})

router.delete('/:id', authToken, isAdmin, async (req, res) => {
    try {
        const id = req.params.id
        const count = await Brand.destroy({ where: { id } })
        if (count === 0) {
            return res.status(404).jsend.fail({ statuscode: 404, message: `No brand found with id=${id}` })
        }
        return res.jsend.success({ statuscode: 200, message: `Brand ${id} deleted` })
    } catch (err) {
        console.error(err);
        return res.status(500).jsend.error({ statuscode: 500, message: 'Server error deleting brand' });
    }
})
module.exports = router