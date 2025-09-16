const { default: axios } = require('axios');
const PaymentService = require('../services/paymentService');
const fs = require("fs");

class PaymentController {
  static async createPaymentOrder(req, res) {
    try {
      const { customer_mobile, amount, order_id, redirect_url, remark1, remark2 } = req.body;

      if (!customer_mobile || !amount || !order_id) {
        return res.status(400).json({
          status: false,
          message: 'Missing required fields: customer_mobile, amount, order_id'
        });
      }

      const orderData = {
        customer_mobile,
        amount,
        order_id,
        redirect_url,
        remark1,
        remark2
      };

      const result = await PaymentService.createOrder(orderData);

      if (result.status === true) {
        return res.status(200).json({
          status: true,
          message: 'Payment order created successfully',
          data: result.result
        });
      } else {
        return res.status(400).json({
          status: false,
          message: result.message || 'Failed to create payment order'
        });
      }
    } catch (error) {
      console.error('Error in createPaymentOrder:', error);
      return res.status(500).json({
        status: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }

  static async checkPaymentStatus(req, res) {
    try {
      const { order_id } = req.body;

      if (!order_id) {
        return res.status(400).json({
          status: false,
          message: 'Missing required field: order_id'
        });
      }

      const result = await PaymentService.checkOrderStatus(order_id);

      if (result.status === 'COMPLETED' || result.status === 'SUCCESS') {
        return res.status(200).json({
          status: true,
          message: 'Payment status retrieved successfully',
          data: result
        });
      } else {
        return res.status(400).json({
          status: false,
          message: result.message || 'Failed to check payment status',
          data: result
        });
      }
    } catch (error) {
      console.error('Error in checkPaymentStatus:', error);
      return res.status(500).json({
        status: false,
        message: 'Internal server error',
        error: error.message
      });
    }
  }



  static async paymentWebhook(req, res) {
    try {
      console.log("Webhook received:", req.body);

      // Save raw webhook data (for debugging)
      fs.appendFileSync("webhook_log.txt", JSON.stringify(req.body, null, 2) + "\n");

      // Extract fields
      const status = req.body.status || "";
      const orderId = req.body.order_id || "";
      let result = req.body.result || {};

      // Handle string result (parse if needed)
      if (typeof result === "string") {
        try {
          result = JSON.parse(result);
        } catch (err) {
          console.error("Failed to parse result string:", err);
          result = {};
        }
      }

      const txnStatus = result.txnStatus || "";
      const amount = result.amount || "";
      const utr = result.utr || "";
      const mobile = result.customer_mobile || "";
      const email = result.remark1 || "";

      // ✅ Business logic
      if (status === "SUCCESS" && txnStatus === "COMPLETED") {
        console.log(`✅ Payment Success for Order ID: ${orderId}, Amount: ${amount}, UTR: ${utr}`);


        return res.status(200).json({
          success: true,
          message: `Payment Success for Order ID: ${orderId}`
        });
      } else {
        console.log(`❌ Payment Failed/Incomplete for Order ID: ${orderId}, Status: ${status}, TxnStatus: ${txnStatus}`);

        return res.status(200).json({
          success: false,
          message: `Payment Failed or Incomplete for Order ID: ${orderId}`
        });
      }
    } catch (error) {
      console.error('Error in paymentWebhook:', error);
      return res.status(500).json({
        success: false,
        message: error.message || error || 'Internal server error processing webhook'
      });
    }
  }
}

module.exports = PaymentController;
