module.exports = (sequelize, DataTypes) => {
    const OrderItem = sequelize.define('OrderItem', {
        id: {
        
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
            validate: {
                min:1
            }
        },
        price_at_purchase: {
            type: DataTypes.DECIMAL(10,2),
            allowNull: false
        }
    },
    {
        tableName: 'order_items'
    }
);

    OrderItem.associate = (db) => {
        // order item belongs to an order
        OrderItem.belongsTo(db.Order, {foreignKey: 'order_id', as: 'order'});
        // order item belong to a product as well
        OrderItem.belongsTo(db.Product, {foreignKey: 'product_id', as:'product'});
    };
    return OrderItem; 
}