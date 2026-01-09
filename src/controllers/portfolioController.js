const portfolioService = require('../services/portfolioService');

const getPortfolio = (req, res) => {
    try {
        const data = portfolioService.getPortfolio();
        res.json({
            status: 'success',
            data: data
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = {
    getPortfolio
};
