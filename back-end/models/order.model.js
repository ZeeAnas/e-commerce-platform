module.exports = (sequelize, DataTypes ) => {
    const Order = sequelize.define('Order', 
        {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        user_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: { model: 'users', key: 'id'},
          onDelete: 'CASCADE'
        },
        status: {
            type: DataTypes.ENUM('In Progress', 'Ordered', 'Completed'),
            allowNull: false,
            defaultValue: 'In progress'

        },
        total_price: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        order_number : {
            type: DataTypes.STRING(8),
            allowNull: false,
            unique: true,
        }, 
        shipping_adress: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        mambership_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: { model: 'memberships', key: 'id' }
        }
    }, 
    {
        tableName: 'orders'
    }
        
    );

    Order.associate = (db) => { 
        // each order belongs to one user
        Order.belongsTo(db.User, {foreignKey: 'user_id', as: 'user'});
        // order can have many order items 
        Order.hasMany(db.OrderItem, {foreignKey:'order_id', as: 'orderItems'});

        Order.belongsTo(db.Membership, { foreignKey: 'membership_id', as: 'membership' })
    }
    return Order;
};