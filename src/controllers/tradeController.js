const tradeService = require('../services/tradeService');

const getTrades = (req, res) => {
    try {
        const data = tradeService.getAllTrades();
        res.json({
            status: 'success',
            data: data
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = {
    getTrades
};
