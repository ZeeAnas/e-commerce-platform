const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
// Ensure you import both User and Role from your models
const { User, Role } = require('../models');

// Remove any redundant jsend.middleware here – app.js already applies it

router.post('/login', async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!((email || username) && password)) {
            return res.status(422).jsend.fail({
                statuscode: 422,
                message: 'username or email and password must be provided'
            });
        }

        const user = await User.findOne({
            where: username ? { username } : { email },
            include: { model: Role }  // include Role model
        });
        if (!user) {
            return res.status(401).jsend.fail({
                statuscode: 401,
                message: 'Invalid credentials'
            });
        }

        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).jsend.fail({
                statuscode: 401,
                message: 'Invalid password'
            });
        }

        const roleName = user.Role ? user.Role.name : null;
        const token = jwt.sign(
            {
                id: user.id,
                username: user.username,
                email: user.email,
                role: roleName
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        return res.status(200).jsend.success({ statuscode: 200, result: { token } });
    } catch (err) {
        console.error(err);
        // Directly sending a response avoids calling next() and having undefined res passed to final handler.
        return res.status(500).jsend.error({ statuscode: 500, message: 'Internal server error!' });
    }
});

module.exports = router;