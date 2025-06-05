const express = require('express'); 
const router = express.Router();

const { seedInitialData } = require('../services/init.service');



//POST/init
router.post('/', async (req, res) => {
    try {
        const result = await seedInitialData()

        if(result.alreadyInitialized) {
            return res.jsend.success ({ statuscode: 200, result: { message: 'Database already initialized' }})
        }
        return res.jsend.success({ statuscode:201, message: 'Database initialized successfully' })
    } catch (err) {
        console.error('Initialization failed:', err.message)
        return res.status(500).jsend.error({ statuscode: 500, message: `Initialization failed ${err.message}`})
    }
});

module.exports = router;