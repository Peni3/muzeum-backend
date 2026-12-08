const express = require('express');
const router = express.Router();
const kincsController = require('./Kincs.controller');

router.post('/', kincsController.createTreasure);
router.get('/:id', kincsController.getTreasureById);
router.patch('/:id', kincsController.patchTreasure);
router.delete('/:id', kincsController.deleteTreasure);

module.exports = router;