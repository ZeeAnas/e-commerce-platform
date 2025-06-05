require ('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');
const fs = require ('fs');
const path = require ('path');

// Instance creation
const sequelize = new Sequelize ({
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: process.env.DB_DIALECT || 'mysql' ,
    define: {
        underscored: process.env.DB_UNDERSCORED === 'true',
        timestamps: true
    }
});

// Our wrapper
const db = { sequelize, Sequelize };


// Importing all models

fs.readdirSync(__dirname)
 .filter(file => file.endsWith('.model.js'))
 .forEach(file => {
    const model = require(path.join(__dirname, file)) (sequelize, DataTypes)
    db[model.name] = model
 });

 Object.values(db).filter(mod => typeof mod.associate === 'function').forEach(mod => mod.associate(db))

 module.exports = db;
