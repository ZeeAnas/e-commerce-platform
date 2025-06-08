const express = require('express');
const fetch = require('node-fetch')
const router = express.Router()
const API_BASE  = 'http://localhost:3000'

// GET/orders 
router.get('/', async(req, res) => {
    const token = req.session.token
    try {
        const apiRes = await fetch (`${API_BASE}/orders`, {
            headers: { Authorization: `Bearer ${token}`}
        });
        const json = await apiRes.json()
        if(json.status === 'success') {
            const orders = json.data.result || [];
            return res.render('orders/index', { orders })
        } else {
            req.flash ('error_msg', json.data.message || 'Failed to load orders')
            return res.render('orders/index', { orders: [] })
        }
    } catch (err) {
        console.error(err);
        req.flash ('error_msg', 'Server error loading orders')
        return res.render('orders/index', { orders: [] })
        
    }
});


// GET an order with s specific :id
router.get('/:id', async(req, res) => {
    const token = req.session.token
    const id = req.params.id
    try {
        const orderRes = await fetch(`${API_BASE}/orders/${id}`, {
            headers: { Authorization :`Bearer ${token}` }
        })
        // fetching its items
        const itemsRes = await fetch(`${API_BASE}/orders/${id}/items`, {
            headers: { Authorization :`Bearer ${token}` }
        })
        const orderJson = await orderRes.json()
        const itemsJson = await itemsRes.json()
        if(orderJson.status === 'success' && itemsJson.status === 'success') {
            const order = orderJson.data.result
            const items = itemsJson.data.result
            return res.render('orders/view', { order, items })
        } else {
            req.flash( 'error_msg', 'Failed to load order details')
            return res.redirect('/orders')
        }
       
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error loading order details')
        return res.redirect('/orders')
        
    }
})

//POST/orders updating order status
router.post('/:id/status', async(req, res) => {
    const token = req.session.token
    const id = req.params.id
    const {status} = req.body
    try {
        const apiRes = await fetch (`${API_BASE}/orders/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`},
            body: JSON.stringify({status})
        })
        const json = await apiRes.json()
        if(json.status === 'success') {
            req.flash('success_msg', 'Orrder status updated')
        } else {
            req.flash('error_msg', json.data.message || 'Failed to updated status')
        }
    } catch (err) {
        console.error(err)
        req.flash('error_msg', 'Server error updating status ')
    }
    return res.redirect(`/orders/${id}`)
})

module.exports = router