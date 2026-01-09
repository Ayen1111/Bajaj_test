const orderService = require('../services/orderService');

const placeOrder = (req, res) => {
    try {
        const order = orderService.placeOrder(req.body);
        res.status(201).json({
            status: 'success',
            data: order
        });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
};

const getOrderById = (req, res) => {
    try {
        const order = orderService.getOrderById(req.params.id);
        if (!order) {
            return res.status(404).json({ status: 'error', message: 'Order not found' });
        }
        res.json({
            status: 'success',
            data: order
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

const getAllOrders = (req, res) => {
    try {
        const orders = orderService.getAllOrders();
        res.json({
            status: 'success',
            data: orders
        });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
};

module.exports = {
    placeOrder,
    getOrderById,
    getAllOrders
};