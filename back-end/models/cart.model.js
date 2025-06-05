module.exports = (sequelize, DataTypes) => {
    const Cart = sequelize.define('Cart', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            allowNull: false,
            primaryKey: true
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'users', key: 'id' }
            
        }
       

    },
    {
        tableName: 'carts'
    }
);
    
    Cart.associate = (db) => {
        // each cart belong to a user
        Cart.belongsTo(db.User, {foreignKey: 'user_id', as: 'user'});
        // cart can have many cart items
        Cart.hasMany(db.CartItem, {foreignKey: 'cart_id', as: 'cartItems'});
    }
    return Cart;
}