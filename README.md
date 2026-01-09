# Simplified Trading Backend - Bajaj Broking Inspired

## Overview
This project is a **simplified trading backend** designed to simulate core trading functionalities found in real-world broker APIs (like Bajaj Broking). It demonstrates how to handle instruments, place orders, execute trades, and manage a portfolio in a RESTful Node.js + Express environment.

**Note:** This is a **simulation**. It uses in-memory storage, mock authentication, and simplified execution logic for educational and interview purposes.

## Project Structure
```text
/
├── server.js               # Entry Point
├── package.json            # Dependencies & Scripts
├── README.md               # Documentation
├── verify_api.ps1          # Verification Script
└── src
    ├── config
    │   └── constants.js    # Enums & Constants
    ├── controllers         # Request Handlers
    │   ├── instrumentController.js
    │   ├── orderController.js
    │   ├── portfolioController.js
    │   └── tradeController.js
    ├── middleware          # Middleware (Auth)
    │   └── authMiddleware.js
    ├── models              # Data Layer
    │   └── dataStore.js    # In-Memory Database
    ├── routes              # API Route Definitions
    │   ├── instrumentRoutes.js
    │   ├── orderRoutes.js
    │   ├── portfolioRoutes.js
    │   └── tradeRoutes.js
    └── services            # Business Logic
        ├── instrumentService.js
        ├── orderService.js
        ├── portfolioService.js
        └── tradeService.js
```

## Key Features
1.  **Instruments API**: Fetch a list of tradable stocks (e.g., RELIANCE, TCS).
2.  **Order Management**:
    -   Place **MARKET** orders (Instant execution).
    -   Place **LIMIT** orders (Executes if price matches mock LTP).
    -   Validations (Quantity, Symbol, Price).
    -   Track Order Status (NEW, PLACED, EXECUTED).
3.  **Trades Log**: View history of executed trades.
4.  **Portfolio API**: Real-time updates of Holdings (Quantity, Average Price) based on trades.
5.  **Mock Authentication**: simulation of a logged-in user context.

## Tech Stack
-   **Framework**: Express.js (Node.js)
-   **Storage**: In-Memory (JavaScript Arrays/Objects) - *Resets on restart*
-   **Architecture**: Layered (Routes -> Controllers -> Services -> Data Model)

## API Documentation

### 1. Instruments
*   **Endpoint:** \`GET /api/instruments\`
*   **Description:** Get list of available instruments.

### 2. Place Order
*   **Endpoint:** \`POST /api/orders\`
*   **Body:**
    \`\`\`json
    {
      "symbol": "RELIANCE",
      "quantity": 10,
      "transactionType": "BUY",   // or "SELL"
      "orderType": "MARKET",      // or "LIMIT"
      "price": 0                  // Required for LIMIT
    }
    \`\`\`
*   **Response:** Order Object with status.

### 3. Get Order
*   **Endpoint:** \`GET /api/orders/:id\`
*   **Description:** Get status of a specific order.

### 4. Portfolio
*   **Endpoint:** \`GET /api/portfolio\`
*   **Description:** Get current holdings.

### 5. Trades
*   **Endpoint:** \`GET /api/trades\`
*   **Description:** Get list of executed trades.

## Assumptions & Mocks
*   **Authentication:** Middleware manually injects a user object (\`req.user\`). No real tokens.
*   **Market Data:** \`lastTradedPrice\` is static in \`dataStore.js\`.
*   **Execution Logic:**
    *   **MARKET** orders execute immediately at the static LTP.
    *   **LIMIT** orders execute immediately if the Limit Price is aggressive enough (Buy Price >= LTP, Sell Price <= LTP). Otherwise, they remain \`PLACED\`.
    *   No partial fills (Full execution or none).

## Setup & Run
1.  Install dependencies:
    \`\`\`bash
    npm install
    \`\`\`
2.  Start the server:
    \`\`\`bash
    npm start
    \`\`\`
3.  Server runs on: \`http://localhost:3000\`

## Interview Context
*   **Scope:** Focused on core trading logic (Order -> Trade -> Portfolio).
*   **Simplicity:** avoided complex DBs or message queues to keep the code clean and explainable.
*   **Extensibility:** Structure allows easily swapping the in-memory store for MongoDB/SQL.
