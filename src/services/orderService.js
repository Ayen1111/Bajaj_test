const { orders, trades, portfolio, instruments } = require('../models/dataStore');
const { ORDER_STATUS, ORDER_TYPE, TRANSACTION_TYPE } = require('../config/constants');
// UUID generation replaced by simple random for this assignment to avoid extra dependencies.

const generateId = () => 'ORD_' + Math.floor(Math.random() * 10000000);
const generateTradeId = () => 'TRD_' + Math.floor(Math.random() * 10000000);

const getAllOrders = () => {
    return orders;
};

const getOrderById = (orderId) => {
    return orders.find(o => o.orderId === orderId);
};

const placeOrder = (orderRequest) => {
    // 1. Validate Request
    const { symbol, quantity, transactionType, orderType, price } = orderRequest;

    if (!symbol || !quantity || !transactionType || !orderType) {
        throw new Error('Missing mandatory fields: symbol, quantity, transactionType, orderType');
    }

    if (quantity <= 0) {
        throw new Error('Quantity must be greater than 0');
    }

    const instrument = instruments.find(i => i.symbol === symbol);
    if (!instrument) {
        throw new Error(`Invalid symbol: ${symbol}`);
    }

    // 2. Create Order Object
    const newOrder = {
        orderId: generateId(),
        symbol,
        quantity,
        transactionType, // BUY / SELL
        orderType, // MARKET / LIMIT
        price: orderType === ORDER_TYPE.LIMIT ? parseFloat(price) : 0,
        status: ORDER_STATUS.NEW,
        timestamp: new Date().toISOString()
    };

    // 3. Execution Logic
    // Simplify: Assume Market Orders execute instantly. 
    // Simplify: Assume Limit Orders execute if Price matches LTP (Mock).

    let isExecuted = false;
    let executionPrice = 0;

    if (orderType === ORDER_TYPE.MARKET) {
        isExecuted = true;
        executionPrice = instrument.lastTradedPrice;
    } else if (orderType === ORDER_TYPE.LIMIT) {
        if (!price) throw new Error('Price is required for LIMIT orders');

        // Simple Limit Matching Logic
        if (transactionType === TRANSACTION_TYPE.BUY && price >= instrument.lastTradedPrice) {
            isExecuted = true;
            executionPrice = price; // Executed at limit price for simplicity
        } else if (transactionType === TRANSACTION_TYPE.SELL && price <= instrument.lastTradedPrice) {
            isExecuted = true;
            executionPrice = price;
        } else {
            // Pending
            newOrder.status = ORDER_STATUS.PLACED;
        }
    }

    if (isExecuted) {
        newOrder.status = ORDER_STATUS.EXECUTED;
        newOrder.filledQuantity = quantity;
        newOrder.averagePrice = executionPrice;

        // Create Trade
        const trade = {
            tradeId: generateTradeId(),
            orderId: newOrder.orderId,
            symbol: newOrder.symbol,
            transactionType: newOrder.transactionType,
            quantity: newOrder.quantity,
            price: executionPrice,
            timestamp: new Date().toISOString()
        };
        trades.push(trade);

        // Update Portfolio
        updatePortfolio(newOrder.symbol, newOrder.transactionType, newOrder.quantity, executionPrice);
    }

    orders.push(newOrder);
    return newOrder;
};

const updatePortfolio = (symbol, transactionType, quantity, price) => {
    const holding = portfolio[symbol] || { symbol, quantity: 0, averagePrice: 0, currentValue: 0 };

    if (transactionType === TRANSACTION_TYPE.BUY) {
        // Weighted Average Price
        const totalValue = (holding.quantity * holding.averagePrice) + (quantity * price);
        const totalQty = holding.quantity + quantity;
        holding.averagePrice = totalQty > 0 ? totalValue / totalQty : 0;
        holding.quantity = totalQty;
    } else {
        // SELL
        // Reduce quantity. Avg price remains same (FIFO/Weighted assumption for P&L separation).
        if (holding.quantity < quantity) {
            // Allow short selling? Assignment doesn't specify.
            // Let's assume NO short selling check for simplicity OR allow it (negative qty).
            // Real systems check margins. Here we just subtract.
        }
        holding.quantity -= quantity;
        // If 0, remove? Or keep 0.
    }

    // Update current value based on Mock LTP (For display purposes, Portfolio API might fetch realtime LTP)
    // But here we rely on the object state.

    // Actually, `currentValue` should be calculated dynamically in getPortfolio based on LTP, 
    // but the task says "Fields: ... currentValue". I'll just store it loosely or calc on read.
    // Let's not store currentValue in the holding object persistence, but calculate it.
    // Wait, the `portfolio` object is simple. Let's just update `quantity` and `averagePrice`.

    if (holding.quantity === 0) {
        delete portfolio[symbol];
    } else {
        portfolio[symbol] = holding;
    }
};


module.exports = {
    getAllOrders,
    getOrderById,
    placeOrder
};
