module.exports = (sequelize, DataTypes) => {
    const CartItem = sequelize.define('CartItem', {
        id: {
           type: DataTypes.INTEGER,
           autoIncrement: true,
           primaryKey: true, 
           allowNull: false
        },
        cart_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'carts', key: 'id' }

        },
        product_id : {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'products', key: 'id' }

        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
            validate: {
                min:1
            }
        }
    },
    {
        tableName: 'cart_items'
    }
);

    CartItem.associate = (db) => {
        // each cartItem belongs to one cart
        CartItem.belongsTo(db.Cart, {foreignKey: 'cart_id', as: 'cart'});
        CartItem.belongsTo(db.Product, {foreignKey: 'product_id', as: 'product'});
    }
    return CartItem;

}