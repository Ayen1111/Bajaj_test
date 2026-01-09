const instrumentService = require('../services/instrumentService');

const getInstruments = (req, res) => {
    try {
        const data = instrumentService.getAllInstruments();
        res.json({
            status: 'success',
            data: data
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = {
    getInstruments
};
