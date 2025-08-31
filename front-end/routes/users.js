var express = require('express');
var router = express.Router();
const fetch = require('node-fetch')
const API_BASE = 'http://localhost:3000'

// GET listing all the users we have
router.get('/', async(req, res) => {
  const token = req.session.token 
  try {
    const apiRes = await fetch(`${API_BASE}/users`, {
      headers: { Authorization: `Bearer ${token}`}
    });
    const json = await apiRes.json()
    if(json.status === "success") {
      const users = json.data.result || []
      return res.render('users/index', { users })
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Server error loading users')
    return res.render('users/index', {users: []})
    
  }
})

// Editing user form
router.get('/edit/:id', async (req, res) => {
  const token = req.session.token
  const id = req.params.id
  try {
    const apiRes = await fetch(`${API_BASE}/users/${id}`, {
      headers: { Authorization: `Bearer ${token}`}
    })
    const json = await apiRes.json()
    if(json.status === "success") {
      const user = json.data.result 
      const roleRes = await fetch(`${API_BASE}/roles`, {
        headers: { Authorization: `Bearer ${token}`}
      })
      const roleJson = await roleRes.json()
      const roles = roleJson.status === "success" ? roleJson.data.result : []
      return res.render('users/edit', { user, roles })
    } else {
      req.flash('error_msg', 'failed to load user')
      return res.redirect('/users')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'Server error loading user')
    return res.render('/users')
  }
})

// POST updating user 
router.post('/edit/:id', async(req, res) => {
  const token = req.session.token
  const id = req.params.id
  const { firstname, lastname, email, role_id } = req.body
  try {
    const apiRes = await fetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type' : 'application/json', Authorization: `Bearer ${token}`},
      body: JSON.stringify({ firstname, lastname, email, role_id })
    })
    const json = await apiRes.json()
    if(json.status === 'success') {
      req.flash('succes_msg', 'User updated')
    } else {
      req.flash('error_msg', json.data.message || 'Failed to update user')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'server error updating')
    return res.redirect('/users')
  }
});

// PST delete a user 
router.post('/delete/:id', async(req, res) => {
  const token = req.session.token
  const id = req.params.id
  try {
    const apiRes = await fetch (`${API_BASE}/users/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}`}
    })
    const json =  await apiRes.json()
    if(json.status === 'success') {
      req.flash('succes_msg', 'User deleted')
    } else {
      req.flash('error_msg', json.data.message || 'Failed to delete user')
    }
  } catch (err) {
    console.error(err);
    req.flash('error_msg', 'server error deleting user')
    return res.redirect('/users')
  }
})

module.exports = router 
