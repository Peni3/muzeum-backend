const { Sequelize } = require('seguelize');
const sequelize = new Sequelize('muzeum', 'root', '', {
        host: 'localhost',
        dialect: 'mysql',
        logging: false
    
});

module.exports = sequelize;