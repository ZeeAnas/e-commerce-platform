module.exports = (sequelize, DataTypes) => {
    const Brand = sequelize.define('Brand', {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING(250),
            allowNull: false,
            validate: {
                len: {
                    args: [3, 250],
                    msg: 'Name must be at least 3 charachters long'
                }
            }
        },
    });
    
    Brand.associate = (db) => {
        // brand has many products
        Brand.hasMany(db.Product, {foreignKey: 'brand_id', as: 'products'});
    };
    return Brand;

};