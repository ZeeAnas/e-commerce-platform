const express = require('express');
const fetch = require('node-fetch');
const router = express.Router()
const API_BASE = 'http://localhost:3000';

router.get('/', async (req, res) => {
    const token = req.session.token;
    // for searching option
    const searchTerm = ( req.query.q || '').trim().toLowerCase();


    try {
        const apiRes = await fetch (`${API_BASE}/categories`, { headers: { Authorization: `Bearer ${token}` } })
        const json = await apiRes.json();
        if (json.status === 'success') {
            const allCategories = json.data.result || [];
            const categories = searchTerm ? allCategories.filter(cat => cat.name.toLowerCase().includes(searchTerm) ) : allCategories
            return res.render('categories/index', {
                categories, searchTerm: req.query.q || ''
            });
        } else {
            req.flash('err_msg', json.message || 'Failed to load categories')
            return res.render('categories/index', {
                categories: [], searchTerm: req.query.q || ''
            })
        }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error loading categories');
        return res.render('categories/index', {
            categories: [],
            searchTerm:  req.query.q || ''
        });
    }
})

// showing add form
router.get('/add', (req, res) => {
    res.render('categories/add')
})

// Add 
router.post('/add', async (req, res) => {
    const token = req.session.token;
    const { name } = req.body;
    try {
      const apiRes = await fetch(`${API_BASE}/categories`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Category created.');
        return res.redirect('/categories');
      } else {
        req.flash('error_msg', json.message || 'Failed to create category');
        return res.redirect('/categories/add');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error creating category');
      return res.redirect('/categories/add');
    }
  });
  
  // Show edit form
router.get('/edit/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    try {
      const apiRes = await fetch(`${API_BASE}/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        return res.render('categories/edit', { category: json.data.result });
      } else {
        req.flash('error_msg', json.message || 'Category not found');
        return res.redirect('/categories');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error loading category');
      return res.redirect('/categories');
    }
  });
  
  // Handle edit
  router.post('/edit/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    const { name } = req.body;
    try {
      const apiRes = await fetch(`${API_BASE}/categories/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ name })
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Category updated.');
        return res.redirect('/categories');
      } else {
        req.flash('error_msg', json.message || 'Failed to update');
        return res.redirect(`/categories/edit/${id}`);
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error updating category');
      return res.redirect(`/categories/edit/${id}`);
    }
  });
  
  // Handle delete
  router.post('/delete/:id', async (req, res) => {
    const token = req.session.token;
    const id = req.params.id;
    try {
      const apiRes = await fetch(`${API_BASE}/categories/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const json = await apiRes.json();
      if (json.status === 'success') {
        req.flash('success_msg', 'Category deleted.');
      } else {
        req.flash('error_msg', json.message || 'Failed to delete');
      }
    } catch (err) {
      console.error(err);
      req.flash('error_msg', 'Server error deleting category');
    }
    return res.redirect('/categories');
  });
  
  module.exports = router;
