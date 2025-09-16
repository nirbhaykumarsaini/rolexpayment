const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const paymentRoutes = require('./src/routes/paymentRoutes');
const { PORT } = require('./src/config/config');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/payment', paymentRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    status: true,
    message: 'IMB Payment Gateway Integration Service is running'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;