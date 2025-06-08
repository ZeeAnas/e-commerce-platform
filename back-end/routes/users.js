var express = require('express');
var router = express.Router();
const userService = require('../services/user.service')
const authToken = require('../middleware/auth')
const {isAdmin } = require('../middleware/authorization')
const { User, Role } = require('../models')



/* GET users listing. */
router.get('/', authToken, isAdmin, async (req, res,) => {

  try {
    const users = await userService.getAllUsers()
    return res.jsend.success({ statuscode: 200, result: users})
  } catch (err) {
    console.error(err);
    return res.status(500).jsend.error({ statuscode: 500, message: 'Failed to load users'})
    
  }

   
});

module.exports = router;
