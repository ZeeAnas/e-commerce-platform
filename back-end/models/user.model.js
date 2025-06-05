module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', 
        {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            allowNull: false,
            primaryKey: true
        },
        firstname: {
            type: DataTypes.STRING(55),
            allowNull: false,
            validate: {
                len: { args: [2, 55], msg: 'Name must be 2 to 55 charachters long' }
            }
        },
        lastname: {
            type: DataTypes.STRING(55),
            allowNull: false,
            validate: {
                len: { args: [2, 55], msg: 'Name must be 2 to 55 charachters long' }
            }
        },
        username: {
            type: DataTypes.STRING(55),
            allowNull: false,
            unique: {
                msg: 'Username already in use'
            },
            validate: {
                len: {
                    args: [3, 55],
                    msg: 'Username must be 3-55 charachters'
                }
            }
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: {
                msg: 'Email already in use'
            },
            validate: {
                isEmail: {
                    msg: 'Email must be valid'
                }
            }
        },
        password: {
            type: DataTypes.STRING(100),
            allowNull: false,
            validate: {
                len: { args: [8, 100], msg: 'Password must be 8 to 100 charachters long' }
            }
        },
        address: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,

        },
        role_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 2,
            references: { model: 'roles', key: 'id'}
        },
        membership_id: {
            type:DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
            references: { model: 'memberships', key: 'id' }
        },
        totalPurchased: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
            validate: {
                min: {
                    args: [0]
                }
            }
        }
    },
        {
            tableName: 'users',
            timestamps:true
        }

    );
    User.associate = (db) => {
        User.belongsTo(db.Role, { foreignKey: 'role_id', as:'role' })
        User.hasOne(db.Cart, { foreignKey: 'user_id', as: 'cart' })
        User.hasMany(db.Order, { foreignKey: 'user_id', as: 'orders' })
        User.belongsTo(db.Membership, { foreignKey: 'membership_id', as: 'membership' })
    }
    return User;

};