const express = require('express');
const { token } = require('morgan');
const router = express.Router();
const fetch = require('node-fetch');
const API_BASE = 'http://localhost:3000'


router.get('/login', (req,res) => {
    res.render('auth/login', {
        error_msg: req.flash('error_msg'),
        success_msg: req.flash('success_msg')
    })
});

router.post('/login', async (req, res) => {
    console.log('> FRONT-END POST /login hit, body =', req.body);
    const { username, password } = req.body
    try {
        const apiRes = await fetch (`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify  ({ username, password })
        });
        const json = await apiRes.json()

        if(json.status === 'success') {
            const {token, user: userPayload } = json.data.result
            

            req.session.token = token
            req.session.user = userPayload

            return req.session.save(err => {
                if (err) {
                  console.error('Session save error:', err);
                  req.flash('error_msg', 'Server error. Try again.');
                  return res.redirect('/login');
                }
                console.log('⏺ Session saved, now redirecting to /dashboard')
            return res.redirect('/dashboard');
            })
        } else {
            req.flash('error_msg', json.message || 'Invalid credentials')
            return res.redirect('/login')
        }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error. try again')
        return res.redirect('/login');
    }
    
});

// Logout
router.get('/logout', (req,res) => {
    req.session.destroy(() => {
        res.redirect('/login')
    })
})
module.exports = router; 