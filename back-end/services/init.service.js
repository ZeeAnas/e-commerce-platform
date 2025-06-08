
const bcrypt = require('bcrypt');
const fetch = require('node-fetch')
const { Role, User, Membership, Category, Product, Brand } = require('../models');

async function seedInitialData() {
    // Cecks if we have any products in our DB and skips seeding
    const existingProducts = await Product.count();
    if (existingProducts > 0) {
        return { alreadyInitialized: true }
    }

    // seeding roles
    await Role.findOrCreate({
        where: { id: 1 },
        defaults: { name: 'admin' }
    });
    await Role.findOrCreate({
        where: { id: 2 },
        defaults: { name: 'user' }
    });

    // Seeding memberships
    await Membership.findOrCreate({
        where: { id: 1 },
        defaults: {
            name: 'Bronze',
            min_treshold: 0,
            max_treshold: 14,
            discount_rate: 0.00
        },
    });
    await Membership.findOrCreate({
        where: { id: 2 },
        defaults: {
            name: 'Silver',
            min_treshold: 15,
            max_treshold: 29,
            discount_rate: 0.15
        },
    });
    await Membership.findOrCreate({
        where: { id: 3 },
        defaults: {
            name: 'Gold',
            min_treshold: 30,
            max_treshold: 999999,
            discount_rate: 0.30
        },
    });

    // seeding Admin user
    const hashedPassword = await bcrypt.hash('P@ssword2023', 10);
    await User.findOrCreate({
        where: { username: 'Admin' },
        defaults: {
            firstname: 'Admin',
            lastname: 'Support',
            username: 'Admin',
            email: 'admin@noroff.no',
            password: hashedPassword,
            address: 'Online',
            phone: '911',
            role_id: 1,
            membership_id: 1,
            totalPurchased: 0
        }
    });



    // Fetching noroff products
    const response = await fetch('http://backend.restapi.co.za/items/products')
    if (!response.ok) {
        throw new Error(`Failed to fetch from noroff API: ${response.status}`)
    }
    const payload = await response.json();
    const noroffItems = Array.isArray(payload) ? payload : payload.data

    const categoryCache = {}

    for (const item of noroffItems) {
        const categoryName = item.category && item.category.name ? item.category.name : item.category

        if (!categoryCache[categoryName]) {
            const [catRow] = await Category.findOrCreate({
                where: { name: categoryName },
                defaults: { name: categoryName }
            });
            categoryCache[categoryName] = catRow;
        }
        const categoryRow = categoryCache[categoryName];

        
        if (!item.name) {
            console.warn(`Skipping product with missing title: ${JSON.stringify(item)}`)
            continue;
        }
        const productName = item.name

        if (!item.imgurl) {
            console.warn(`Skipping product with missing imgurl: ${JSON.stringify(item)}`);
            continue;
          }

        const imageUrl = item.imgurl;

        // 4) FIND or CREATE a Brand for this item
        //    Adjust “item.brand” below if Noroff’s JSON uses a different field name for brand
        // FIND or CREATE a Brand for this item
        let brandName = 'Unknown Brand';       // ← changed to let
        if (item.brand && typeof item.brand === 'string' && item.brand.trim() !== '') {
            brandName = item.brand.trim();
        }
        const [brandRow] = await Brand.findOrCreate({
            where: { name: brandName },
            defaults: { name: brandName }
        });

        // Creating product pointing to that category
        await Product.create({
            name: productName,
            description: item.description || null,
            unitprice: parseFloat(item.price) || 0.0,
            date_added: new Date(),
            imgurl: imageUrl,
            quantity: typeof item.stock === 'number' ? item.stock : 10,
            category_id: categoryRow.id,
            brand_id: brandRow.id,
            is_deleted: false


        })

    }
    return { alreadyInitialized: false };


}

module.exports = { seedInitialData }