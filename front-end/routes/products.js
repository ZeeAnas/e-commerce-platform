const express = require('express');
const router = express.Router();
const fetch = require('node-fetch')
const API_BASE = 'http://localhost:3000'

// Listing and searching for product
router.get('/', async (req, res) => {
    const token = req.session.token;
    const searchTerm = (req.query.q || '').trim().toLowerCase();
    const selectedCategory = req.query.category || '';
    const selectedBrand = req.query.brand || ''
    

    try {
        const [prodRes, brandRes, catRes ]= await Promise.all ([
            fetch (`${API_BASE}/products`, { headers: { Authorization: `Bearer ${token}` }}),
            fetch (`${API_BASE}/brands`, { headers: { Authorization: `Bearer ${token}`}}),
            fetch (`${API_BASE}/categories`, { headers: { Authorization: `Bearer ${token}`}})
            ])
         const [prodJson, brandsJson, catsJson ] = await Promise.all ([prodRes.json(), brandRes.json(), catRes.json()])

         let allProducts = prodJson.status === 'success' ? Array.isArray(prodJson.data.result) ? prodJson.data.result : [] : []
         const brands = brandsJson.status === 'success' ? brandsJson.data.result : []
         const categories = catsJson.status === 'success' ? catsJson.data.result : []

         let products = allProducts.filter(p => (!searchTerm || p.name.toLowerCase().includes(searchTerm) || (p.description||'').toLowerCase().includes(searchTerm)))
          // for dropdown for category and brand
         if(selectedBrand) {
            products = products.filter( p =>{
                const bId = p.brand?.id ?? p.brand_id;
                return String(bId) === selectedBrand
            } )
         }
         if(selectedCategory) {
            products = products.filter( p =>{
                const catId = p.category?.id ?? p.category_id;
                return String(catId) === selectedCategory
            } )
         }
         return res.render('products/index', { products,
            searchTerm: req.query.q || '',
            selectedBrand,
            selectedCategory, 
            categories,
            brands
         })

    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error loading products');
        return res.render('products/index', {
            products: [],
            searchTerm: req.query.q || '',
            selectedCategory: req.query.category || '',
            selectedBrand: req.query.brand || '',
            categories: [],
            brands: []
        });
    }

});

// add product form
router.get('/add', async (req, res) => {
    console.log('→ [products] GET /add was called, session.user =', req.session.user);
    const token = req.session.token
    try {
        // Brand and category for dropdown
        const [brandRes, catRes] = await Promise.all([
            fetch(`${API_BASE}/brands`, { headers: { Authorization: `Bearer ${token}` } }),
            fetch(`${API_BASE}/categories`, { headers: { Authorization: `Bearer ${token}` } }),

        ])
        const brandJson = await brandRes.json()
        const catJson = await catRes.json()
        return res.render('products/add', {
            brands: brandJson.status === 'success' ? brandJson.data.result : [],
            categories: catJson.status === 'success' ? catJson.data.result : []
        })
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error loading form data');
        return res.redirect('/products');
    }
})

router.post('/add', async (req, res) => {
    const token = req.session.token;
    const {
        name, description, quantity, unitprice, brand_id, category_id, imgurl
    } = req.body
    try {
        const apiRes = await fetch(`${API_BASE}/products`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token} `
            },
            body: JSON.stringify({
                name,
                description,
                quantity: Number(quantity),
                unitprice: Number(unitprice),
                
                category_id: Number(category_id),
                brand_id: Number(brand_id),
                imgurl,
                date_added: new Date()
            })
        });
        const json = await apiRes.json();
        if (json.status === 'success') {
            req.flash('success_msg', 'Product created.')
            return res.redirect('/products')
        } else {
            req.flash('error_msg', json.message || 'failed to create product');
            return res.redirect('/products/add')
        }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error creating product')
        return res.redirect('/products/add')
    }
})
// edit product form 
router.get('/edit/:id', async (req, res) => {
    const token = req.session.token
    const id = req.params.id
    try {
        const [prodRes, brandRes, catRes] = await Promise.all([
            fetch(`${API_BASE}/products/${id}`, { headers: { Authorization: `Bearer ${token}` } }),
            fetch(`${API_BASE}/brands`, { headers: { Authorization: `Bearer ${token}` } }),
            fetch(`${API_BASE}/categories`, { headers: { Authorization: `Bearer ${token}` } })
        ])
        const prodJson = await prodRes.json()
        const brandJson = await brandRes.json()
        const catJson = await catRes.json()

        if( prodJson.status === 'success' && brandJson.status === 'success' && catJson.status === 'success') {
            return res.render('products/edit', {
                product: prodJson.data.result,
                brands: brandJson.data.result,
                categories: catJson.data.result
            })
        } else {
            req.flash('error_msg', 'Failed to load product or lookup data')
            return res.redirect('/products')
        }
    } catch (err) {
       console.error(err);
       req.flash('error_msg', 'Server error loading product')
       return res.redirect('/products')
       
    }
})
// Edit product
router.post('/edit/:id', async (req, res) => {
    const token = req.session.token
    const id = req.params.id
    const { name, description, quantity, unitprice, discount, brand_id, category_id, imgurl } = req.body

    try {
     const apiRes = await fetch(`${API_BASE}/products/${id}`, {
        method: "PUT",
        headers: {
            'Content-Type': 'application/json',
            Authorization:  `Bearer ${token}`
          },
          body: JSON.stringify({
            name,
            description,
            quantity: Number(quantity),
            unitprice: Number(unitprice),
            discount: Number(discount),
            brand_id: Number(brand_id),
            category_id: Number(category_id),
            imgurl
            
          })
     })
     const json = await apiRes.json()
     if(json.status === 'success') {
        req.flash('success_msg', 'Product updated.')
        return res.redirect('/products')
     } else {
        req.flash('error_msg', json.message || 'Failed to update product')
        return res.redirect(`/products/edit/${id}`)
     }
    } catch (err) {
        console.error(err);
        req.flash('error_msg', 'Server error updating product');
        return res.redirect(`/products/edit/${id}`);
    }
})

// Delete product
router.post('/delete/:id', async(req, res) => {
    const token = req.session.token
    const id = req.params.id
    try {
        const apiRes = await fetch(`${API_BASE}/products/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json',Authorization: `Bearer ${token}`}, body: JSON.stringify({ is_deleted: true})
        })
        const json = await apiRes.json();
        if(json.status === 'success') {
            req.flash('success_msg', 'Product deleted')
        } else {
            req.flash ('error_msg', json.message || 'Failed to delete product')
        }
    } catch (err) {
        console.error(err);
    req.flash('error_msg', 'Server error deleting product');
    }
    return res.redirect('/products');
})
module.exports = router 