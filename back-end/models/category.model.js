module.exports = (sequelize, DataTypes) => {
    const Category = sequelize.define('Category', {
        id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                allowNull: false,
                primaryKey: true
        },
        name: {
            type: DataTypes.STRING(50),
            allowNull: false,
            validate: {
                len: { args: [3,50], msg: 'Name must be 3-50 charachters longs'}
            }
        }
    });
    
    Category.associate = (db) => {
        // category can have many products
        Category.hasMany(db.Product, {foreignKey: 'category_id', as: 'products'})
    }
    return Category;
};