const { trades } = require('../models/dataStore');

const getAllTrades = () => {
    return trades;
};

module.exports = {
    getAllTrades
};
