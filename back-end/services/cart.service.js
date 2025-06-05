const crypto = require('crypto');
const { Op } = require ('sequelize');
const { Cart, CartItem, Product, User, Membership, Order, OrderItem } = require('../models');

function generateOrderNumber() {
    return crypto.randomBytes(6).toString('base64').replace(/[^a-zA-Z0-9]/g, '').slice(0, 8)
}

async function getOrCreateCart(userId) {
    let cart = await Cart.findOne ({ where: { user_id: userId } });
    if (!cart) {
        cart = await Cart.create({ user_id: userId })
    }
    return cart
}

// Add a product to the user s cart 
async function addToCart (userId, productId, count = 1) {

    // Starting by finding or creating user's cart 
    const cart = await getOrCreateCart(userId);

    // Finding the product and checking stock
    const product = await Product.findByPk(productId);
    if(!product) {
        throw new Error('Product not found');
    }
    if(product.quantity < count) {
        throw new Error('Product is sold out');
    }
    

    // Checking if the CartItem already exists
    let item = await CartItem.findOne ({ where : { cart_id: cart.id, product_id: productId } })
    if(item) {
        // customer can choose the quantity but should not exceed available stock
        const newQty = item.quantity + count
        if(newQty > product.quantity) {
            throw new Error ('Cannot exceed available stock')
        }
        item.quantity = newQty;
        await item.save();
        return item;
    }

    // otherwise we create a new cartItem
    const newItem = await CartItem.create ({ 
        cart_id: cart.id,
        product_id: productId,
        quantity: count
    });
    return newItem


}

async function getAllCartItems(options) {
    return await CartItem.findAll(options)
}
// Checkout the user's cart
async function checkout(userId, currentPurchased, shippingAdress) {
    // Loading the cart
    const cart = await Cart.findOne ({ where : { user_id: userId } });
    if(!cart) {
        throw new Error('No cart found');
    }

    // Loading CartItems with product included
    const cartItems = await CartItem.findAll ({ where: { cart_id: cart.id }, include: { model: Product, as :'product' } });
    if (cartItems.length === 0 ) {
        throw new Error (' Cart is empty');
    }

    // validation of stock
    cartItems.forEach(ci => {
        if(ci.quantity > ci.product.quantity) {
            throw new Error (`Not enough stock for product: ${ci.product.unitprice}`);
        }
        
    });

    // calculating the total price
        // we are calcuatin the cost of each item (quantity * unitprice) then adding cost to total
        const rawTotal = cartItems.reduce((sum, ci) => { 
            return sum + ci.quantity * parseFloat(ci.product.unitprice) }, 0 );
    
            //Calculating how many items the user is goung to buy now, then the new totalPurchased
            const purchasedNow = cartItems.reduce((s, ci) => s + ci.quantity, 0)
            const newTotalPurchased = currentPurchased + purchasedNow;
    
           // getting the correct membership status
           const membership = await Membership.findOne ({
            where : {
                min_treshold: { [Op.lte]: newTotalPurchased },
                max_treshold: { [Op.gte ]: newTotalPurchased }
            }
           });
           if(!membership) {
            throw new Error('No membership tier found for this total purchase')
           }
           
           // calculating the discounted total
           const rate = parseFloat(membership.discount_rate); // since discount_rate is a decimal 
           const discountedTotal = parseFloat((rawTotal *(1-rate)).toFixed(2));
    
           // Creating an order 
           const order = await Order.create({
            user_id: userId,
            membership_id: membership.id,
            total_price: discountedTotal,
            order_number: generateOrderNumber(),
            shipping_adress
           });
    
           //
           await OrderItem.bulkCreate(
            cartItems.map(ci => ({
                order_id: order.id,
                product_id: ci.product_id,
                quantity: ci.quantity,
                price_at_purchase: ci.product.unitprice
            }))
           );
          
    
           // clearing the cart 
           await CartItem.destroy({ where: { cart_id: cart.id } });
    
           //Updating the users totalPurchased and membership_id for next time
           await User.update ({ totalPurchased: newTotalPurchased, membership_id: membership.id }, { where: { id: userId } } );

           return order;
}

module.exports = {getOrCreateCart, addToCart, getAllCartItems, checkout}