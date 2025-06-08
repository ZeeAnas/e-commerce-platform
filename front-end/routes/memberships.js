const express = require('express');
const router = express.Router();
const fetch = require('node-fetch')
const API_BASE = 'http://localhost:3000'

// GET listing all the memberhsips we have
router.get('/', async(req, res) => {
  const token = req.session.token 
  try {
    const apiRes = await fetch(`${API_BASE}/memberships`, {
      headers: { Authorization: `Bearer ${token}`}
    });
    const json = await apiRes.json()
    if(json.status === "success") {
      const memberPlans = json.data.result || []
      return res.render('memberships/index', { memberPlans})
    } else {
        req.flash('error_msg', json.data.message || 'Failed to load memberhsips')
        return res.render('memberships/index', { memberPlans: []})
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Server error loading memberships')
    return res.render('memberships/index', {memberPlans : []})
    
  }
})

// add memebrship form
router.get('/add', (req, res) => {
    res.render('memberships/add')
})

// add new memberhsip plan
router.post('/add', async(req, res) => {
    const token = req.session.token
    const { name, min_treshold, max_treshold, discount_rate } = req.body 
    try {
        const apiRes = await fetch(`${API_BASE}/memberships`, {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ name,
                 min_treshold: Number(min_treshold),
                max_treshold: Number(max_treshold),
                discount_rate: parseFloat(discount_rate)
            })
        })
        const json = await apiRes.json()
        if(json.status === 'success') {
            req.flash('success_msg', 'Membership added')
            return res.redirect('/memberships')
        } else {
            req.flash('error_msg', json.data.message || 'Failed to add membership')
            return res.redirect('/memberships/add')
        }
    } catch (err) {
        console.error(err);
    req.flash('error_msg', 'Server error creating membership ')
    return res.render('memberships/add')
    }
})
// Editing membership form
router.get('/edit/:id', async (req, res) => {
  const token = req.session.token
  const id = req.params.id
  try {
    const apiRes = await fetch(`${API_BASE}/memberships/${id}`, {
      headers: { Authorization: `Bearer ${token}`}
    })
    const json = await apiRes.json()
    if(json.status === "success") {
      const memberPlan = json.data.result 
      
      return res.render('memberships/edit', { memberPlan })
    } else {
      req.flash('error_msg', 'failed to load memberhsip')
      return res.redirect('/memberships')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Server error loading membership')
    return res.redirect('/memberships')
  }
})

// POST updating membership 
router.post('/edit/:id', async(req, res) => {
  const token = req.session.token
  const id = req.params.id
  const { name, min_treshold, max_treshold, discount_rate } = req.body
  try {
    const apiRes = await fetch(`${API_BASE}/memberships/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type' : 'application/json', Authorization: `Bearer ${token}`},
      body: JSON.stringify({ name, min_treshold:Number(min_treshold), max_treshold:Number(max_treshold), discount_rate:parseFloat(discount_rate) })
    })
    const json = await apiRes.json()
    if(json.status === 'success') {
      req.flash('success_msg', 'Membership updated')
    } else {
      req.flash('error_msg', json.data.message || 'Failed to update membership')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'server error updating membership')
    return res.redirect('/memberships')
  }
});

// PST delete a membership 
router.post('/delete/:id', async(req, res) => {
  const token = req.session.token
  const id = req.params.id
  try {
    const apiRes = await fetch (`${API_BASE}/memberships/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}`}
    })
    const json =  await apiRes.json()
    if(json.status === 'success') {
      req.flash('success_msg', 'membership deleted')
    } else {
      req.flash('error_msg', json.data.message || 'Failed to delete membership')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'server error deleting membership')
    return res.redirect('/memberships')
  }
})

module.exports = router 