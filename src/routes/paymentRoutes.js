const express = require('express');
const router = express.Router();
const PaymentController = require('../controllers/paymentController');
const bodyParser = require('body-parser');

// Middleware to parse form data
const urlencodedParser = bodyParser.urlencoded({ extended: false });

// Create payment order
router.post('/create-order', PaymentController.createPaymentOrder);

// Check payment status
router.post('/check-status', PaymentController.checkPaymentStatus);

// Webhook endpoint for payment notifications
router.post('/webhook', urlencodedParser, PaymentController.paymentWebhook);

module.exports = router;