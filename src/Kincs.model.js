const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Kincs = sequelize.define('Kincs', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    megnevezes: {
        type: DataTypes.STRING(120),
        allowNull: false,
    }
    korszak: {
        type: DataTypes.STRING(60),
        
    }
});