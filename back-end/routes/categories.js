const express = require('express')
const router = express.Router();
const categoryService = require ('../services/category.service');
const { isAdmin } = require('../middleware/authorization')
const authToken = require('../middleware/auth')


// GET all categories
router.get('/', async (req, res) => {
    try {
        const categories = await categoryService.getAllCategories();
        return res.jsend.success({ statuscode: 200, result: categories})
    } catch (err) {
        console.error(err)
        return res.status(500).jsend.error ({ statuscode:500, message: err.message})
        
    }
}); 
router.get('/:id', authToken, isAdmin, async(req, res) => {
    try {
        const id = req.params.id
    const category = await categoryService.getCategoryById(id)
    if(!category) {
        return res.status(404).jsend.fail({ statuscode: 404, message: `no category found with id=${id}`})
    }
    return res.jsend.success({ statuscode: 200, result: category })
    } catch (err) {
        console.error(err);
    return res
      .status(500)
      .jsend.error({ statuscode: 500, message: 'Server error fetching category' });
    }
    
})

// POST /categories
// creating new category for admin only 
router.post('/', authToken, isAdmin, async(req, res) => {
    try {
        const newCategory = await categoryService.createCategory(req.body);
        return res.status(201).jsend.success({ statuscode:201, result: newCategory})
    } catch (err) {
        console.error(err)
        return res.status(400).jsend.error({ statuscode: 400, message: err.message })
    }
});

//PUT /product/:id
// updating category for admin only
router.put('/:id', authToken,isAdmin, async(req, res) =>{
    try {
        const [count] = await categoryService.updateCategory(req.params.id, req.body);
        if(count===0) {
            return res.status(404).jsend.fail ({ statuscode:404, message: `No category found with id=${req.params.id}`})
        } const updatedCategory = await categoryService.getCategoryById(req.params.id);
        return res.jsend.success ({ statuscode: 200, result: updatedCategory})
    } catch (err) {
        console.error(err)
        return res.status(400).jsend.error ({ statuscode:400, message: err.message })
    }
});

//DELETE /category/:id
// deleting category for admin only
router.delete('/:id', authToken, isAdmin, async(req, res) => {
    try {
        const [count] = await categoryService.deleteCategory(req.params.id, req.body);
        if(count===0) {
            return res.status(404).jsend.fail ({ statuscode:404, message: `No category found with id=${req.params.id}`})
        } 
        return res.jsend.success ({ statuscode: 200, message: `Product ${req.params.id} has been deleted` })
    } catch (err) {
        console.error(err)
        return res.status(400).jsend.error ({ statuscode:400, message: err.message })
    }
});

module.exports = router 