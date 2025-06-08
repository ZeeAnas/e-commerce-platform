module.exports = (sequelize, DataTypes) => {
    const Product = sequelize.define('Product', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                len: {
                    args: [1, 100],
                    msg: 'Name must be 1-100 charachters longs'

                }

            }

        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        unitprice: {
            type: DataTypes.FLOAT,
            allowNull: false,
        },
        date_added: {
            type: DataTypes.DATE,
            allowNull: false,
            defaultValue: DataTypes.NOW
        },
        imgurl: {
            type: DataTypes.STRING,
            allowNull: false,
            
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        is_deleted: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: false
        }
    }, {
        tableName: 'products',
        timestamps: true
    });

    Product.associate = (db) => {
        // product belongs to a brand
        Product.belongsTo(db.Brand, {foreignKey: 'brand_id', as: 'brand' });
        // product can be at many cartItems 
        Product.hasMany(db.CartItem, {foreignKey: 'product_id', as: 'cartItems'});
        // product can be at many orderItems 
        Product.hasMany(db.OrderItem, {foreignKey: 'product_id', as: 'orderItems'});
        // product belongs to a category
        Product.belongsTo(db.Category, {foreignKey: 'category_id', as: 'category' });

    }

    return Product;
};