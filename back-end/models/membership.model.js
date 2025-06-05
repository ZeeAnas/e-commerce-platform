module.exports = (sequelize, DataTypes) => {
    const Membership = sequelize.define ('Membership',{
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING(20),
            allowNull: false,
            unique: true,
            validate: {
                isIn: {
                    args: [['Bronze', 'Silver', 'Gold']],
                    msg: 'Invalid membership name'
                }
            }
        },
        min_treshold: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        max_treshold: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        discount_rate: {
            type: DataTypes.DECIMAL(4,2),
            allowNull: false,
        }
    },
    {
        tableName: 'memberships',
        timestamps: false
    }
    );
    
    Membership.associate = db => {
        Membership.hasMany(db.User, { foreignKey: 'membership_id', as: 'users' });
        Membership.hasMany(db.Order, { foreignKey: 'membership_id', as: 'orders'})
    };
    return Membership
}