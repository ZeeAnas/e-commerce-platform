
const bcrypt = require('bcrypt');
const { Role, User, Membership, Category, Product, sequelize } = require('../models');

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

    // Seeding memberships
    await Membership.findOrCreate({
        where: { id: 2 },
        defaults: {
            name: 'Bronze',
            min_threshhold: 0,
            max_threshold: 14,
            discount_rate: 0.00
        },
    });
    await Membership.findOrCreate({
        where: { id: 1 },
        defaults: {
            name: 'Silver',
            min_threshhold: 15,
            max_threshold: 29,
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

        // Creating product pointing to that category
        await Product.create({
            name: item.tittle,
            description: item.description || null,
            unitprice: parseFloat(item.price) || 0.0,
            date_added: new Date(),
            imgurl: Array.isArray(item.images) && item.images.length ? item.images[0] : item.thumbnail || null,
            quantitiy: typeof item.stock === 'number' ? item.stock : 10,
            category_id: categoryRow.id

        })
        
    }
    return { alreadyInitialized: false };


}

module.exports = { seedInitialData }