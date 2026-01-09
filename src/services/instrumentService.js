const { instruments } = require('../models/dataStore');

const getAllInstruments = () => {
    return instruments;
};

module.exports = {
    getAllInstruments
};
