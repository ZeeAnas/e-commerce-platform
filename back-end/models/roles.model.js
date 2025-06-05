module.exports = (sequelize, DataTypes) => {
    const Role = sequelize.define('Role', 
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(20),
                allowNull: false,
                unique: true,
                validate: {
                    isIn: {
                        args: [['admin', 'user']], msg : 'Role must be either "admin" or "user"'
                    }
                }
            }
        },
        {
            tableName: 'roles'
        }
    )
    Role.associate = (db) => {
        Role.hasMany(db.User, { foreignKey: 'role_id', as: 'users' })
    };
    return Role; 
}