// src/models/dataStore.js

// Initial Mock Instruments (Reference Data)
const instruments = [
  { symbol: 'RELIANCE', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 2500.00 },
  { symbol: 'TCS', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 3400.00 },
  { symbol: 'INFY', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 1450.00 },
  { symbol: 'BAJFINANCE', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 7200.00 },
  { symbol: 'HDFCBANK', exchange: 'NSE', instrumentType: 'EQUITY', lastTradedPrice: 1600.00 },
  { symbol: 'NIFTY 50', exchange: 'NSE', instrumentType: 'INDEX', lastTradedPrice: 19500.00 }
];

// In-memory Stores
const orders = [];
const trades = [];

// Portfolio: Map of Symbol -> { quantity, averagePrice }
const portfolio = {};

module.exports = {
  instruments,
  orders,
  trades,
  portfolio
};
