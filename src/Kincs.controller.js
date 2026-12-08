const Kincs = require('./Kincs.model');

const createTreasure = async (req, res) => {
    try {
        const {megnevezes, korszak, lelohely, becsultErtek, kiallitva} = req.body;

        if (!megnevezes || !korszak || !lelohely ||  becsultErtek === undefined || becsultErtek === null){
            return res.status(400).json({
                message: 'Kötelező adatok hiányoznak!'
            });
        }

        const ujKincs = await Kincs.create({
            megnevezes,
            korszak,
            lelohely,
            becsultErtek,
            kiallitva
        })

        return res.status(201).json({
            message: 'Kincs sikeresen rögzítve!',
            data: ujKincs
        });
    }
    catch (error) {
        return res.status(500).json({
            message: 'Adatbázishiba!'
        });
    }
}

const getTreasureById = async (req, res) => {
    try {
        const { id } = req.params;
        const kincs = await Kincs.findByPk(id);

        if (!kincs) {
            return res.status(404).json({
                message: 'Megadott azonosítójú kincs nem létezik!'
            });
        }

        return res.status(200).json({
            message: 'Kincs adatai sikeresen lekérdezve!',
            data: kincs
        });
    } catch (error) {
        return res.status(500).json({
            message: 'Adatbázishiba!'
        });
    }
}

const patchTreasure = (req, res) => {
    return res.status(405).json({
        message: 'Method Not Allowed'
    });
}

const deleteTreasure = (req, res) => {
    return res.status(501).json({
        message: 'Not Implemented'
    });
}

module.exports = {
    createTreasure,
    getTreasureById,
    patchTreasure, 
    deleteTreasure
}