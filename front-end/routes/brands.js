const express = require('express');
const fetch = require('node-fetch');
const router = express.Router()
const API_BASE = 'http://localhost:3000';

router.get('/', async (req, res) => {
    const token = req.session.token;
    // for searching option
    const searchTerm = req.query.q || '';
    
        

    try {
        const apiRes = await fetch(`${API_BASE}/brands`, { headers: { Authorization: `Bearer ${token}` } })
        const json = await apiRes.json();
        if (json.status === 'success') {

            const allBrands =  Array.isArray(json.data.result) ? json.data.result : []
            const brands = searchTerm ? allBrands.filter(b=> b.name.toLowerCase().includes(searchTerm)): allBrands
            return res.render('brands/index', {
                brands, searchTerm
            });
        } else {
            req.flash('err_msg', json.message || 'Failed to load brands')
            return res.render('brands/index', {
                brands: [], searchTerm:req.query.q || ''
            })
        }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error loading brands');
        return res.render('brands/index', {
            brands: [],
            searchTerm:req.query.q || ''
        });
    }
})

// showing add form
router.get('/add', (req, res) => {
    res.render('brands/add')
})

// Add 
router.post('/add', async (req, res) => {
    const token = req.session.token;
    const { name } = req.body;
    try {
      const apiRes = await fetch(`${API_BASE}/brands`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Brand created.');
        return res.redirect('/brands');
      } else {
        req.flash('error_msg', json.message || 'Failed to create Brand');
        return res.redirect('/brands/add');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error creating Brand');
      return res.redirect('/brands/add');
    }
  });
  
  // Show edit form
router.get('/edit/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    try {
      const apiRes = await fetch(`${API_BASE}/brands/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        return res.render('brands/edit', { brand: json.data.result });
      } else {
        req.flash('error_msg', json.message || 'Brand not found');
        return res.redirect('/brands');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error loading Brand');
      return res.redirect('/brands');
    }
  });
  
  // Handle edit
  router.post('/edit/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    const { name } = req.body;
    try {
      const apiRes = await fetch(`${API_BASE}/brands/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Brand updated.');
        return res.redirect('/brands');
      } else {
        req.flash('error_msg', json.message || 'Failed to update');
        return res.redirect(`/brands/edit/${id}`);
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error updating Brand');
      return res.redirect(`/brands/edit/${id}`);
    }
  });
  
  // Handle delete
  router.post('/delete/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    try {
      const apiRes = await fetch(`${API_BASE}/brands/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Brand deleted.');
      } else {
        req.flash('error_msg', json.message || 'Failed to delete');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error deleting Brand');
    }
    return res.redirect('/brands');
  });
  
  module.exports = router;