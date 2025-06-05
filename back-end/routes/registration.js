const express = require('express');
const router = express.Router()
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require ('../models');



router.post ('/register', async (req, res) => {
    try {
        // hashing the new user password before passing in it to the database
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        // all the validations difened in model will be run here
        const newUser = await User.create ({
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            username: req.body.username,
            email: req.body.email,
            password: hashedPassword,
            address: req.body.address,
            phone: req.body.phone,
        });

        const token = jwt.sign ({ id: newUser.id, username: newUser.username, email: newUser.email, role: newUser.role }, process.env.JWT_SECRET, {expiresIn: process.env.JWT_EXPIRES_IN });
        
        return res.status(201).jsend.success({
            statuscode: 201,
            result: {
               
                    id: newUser.id,
                    username: newUser.username,
                    email: newUser.email,
                    role: newUser.role,
                    membershipStatus: newUser.membershipStatus,
                    totalPurchased: newUser.totalPurchased,
                    token
                
            }
        })
    } catch (err) {

        if(err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError' ) {
            const messages = err.errors.map(e => e.message).join('; ')
            return res.status(400).jsend.fail ({
                statuscode: 400, message: messages
                
            })
        }
        console.error(err)
        return res.status(500).jsend.error({ statuscode: 500, message: 'Internal server error' })

        
    }
});

module.exports = router;  