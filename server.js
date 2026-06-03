require('dotenv').config();

const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = process.env.PORT || 5000;

const authRoutes = require('./src/routes/authRoutes.js');
const txnRoutes = require('./src/routes/txnRoutes.js');
const walletRoutes = require('./src/routes/walletRoutes.js'); // New Routes
const connectDB = require('./src/config/db.js');

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load Swagger Document First
let swaggerDocument;

try {
    swaggerDocument = require('./swagger-output.json');
} catch (error) {
    console.error('Failed to load Swagger document:', error.message);
    process.exit(1);
}

// Swagger Route
app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument)
);

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to the PhonePe Backend System!');
});

// Auth Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', txnRoutes);
app.use('/api/wallet', walletRoutes); // Integrated Wallet Routes


// Start Server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    console.log(`Swagger UI available at http://localhost:${port}/api-docs`);
});