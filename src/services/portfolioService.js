const { portfolio } = require('../models/dataStore');

const getPortfolio = () => {
    // Convert portfolio object to array for API response
    return Object.values(portfolio);
};

module.exports = {
    getPortfolio
};
