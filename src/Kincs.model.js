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
    },
    korszak: {
        type: DataTypes.STRING(60),
        allowNull: false,
    },
    lelohely: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    becsultErtek: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
    },
    kiallitva: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
}, {
    tableName: 'kincsek',
    timestamps: true,
    createdAt: 'leltarbaVetel',
    updatedAt: false,
});

module.exports = Kincs;