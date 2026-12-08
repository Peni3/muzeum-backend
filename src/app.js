const express = require('express');
const sequelize = require('./db');
const kincsRouter = require('./Kincs.router');
require('./Kincs.model');

const app = express();
const PORT = 3500;

app.use(express.json());
app.use('/api/treasure', kincsRouter);

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Sikeres kapcsolódás az adatbázishoz!');

        await sequelize.sync();
        console.log('Az adatbázis modellek szinkronizálása megtörtént!');

        app.listen(PORT, () => {
            console.log(`A szerver elindult a http://localhost:${PORT} címen.`);
        });
    }
    catch (error) {
            console.error('Hiba történt az adatbázishoz való kapcsolódás vagy a szerver indítása során:', error.message);
    }
}

startServer();