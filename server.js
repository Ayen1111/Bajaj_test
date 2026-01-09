const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const authMiddleware = require('./src/middleware/authMiddleware');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(authMiddleware);

// Routes (Placeholder for now)
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to the Simplified Trading Backend APIs' });
});

// Import Routes
const instrumentRoutes = require('./src/routes/instrumentRoutes');
const orderRoutes = require('./src/routes/orderRoutes');
const tradeRoutes = require('./src/routes/tradeRoutes');
const portfolioRoutes = require('./src/routes/portfolioRoutes');

app.use('/api/instruments', instrumentRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/portfolio', portfolioRoutes);


// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Simulating Bajaj Broking APIs`);
});
