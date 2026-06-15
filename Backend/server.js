const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./db');
const userRoutes = require('./userRoutes');
const createCheckoutSession = require('./paymentController');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
    res.send('API BeautyLux fonctionne 🚀');
});

// Routes
app.use('/api/users', userRoutes);
app.post('/api/payment/create-checkout-session', createCheckoutSession);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));