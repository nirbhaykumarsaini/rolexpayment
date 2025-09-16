const axios = require('axios');
const { IMB_CONFIG } = require('../config/config');
const querystring = require('querystring');

class PaymentService {
  static async createOrder(orderData) {
    try {
      const payload = {
        customer_mobile: orderData.customer_mobile,
        user_token: IMB_CONFIG.USER_TOKEN,
        amount: orderData.amount,
        order_id: orderData.order_id,
        redirect_url: IMB_CONFIG.REDIRECT_URL,
        remark1: orderData.remark1 || '',
        remark2: orderData.remark2 || ''
      };

      const response = await axios.post(
        `${IMB_CONFIG.BASE_URL}${IMB_CONFIG.CREATE_ORDER_ENDPOINT}`,
        querystring.stringify(payload),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error creating order:', error.response?.data || error.message);
      throw error;
    }
  }

  static async checkOrderStatus(orderId) {
    try {
      const payload = {
        user_token: IMB_CONFIG.USER_TOKEN,
        order_id: orderId
      };

      const response = await axios.post(
        `${IMB_CONFIG.BASE_URL}${IMB_CONFIG.CHECK_STATUS_ENDPOINT}`,
        querystring.stringify(payload),
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
          }
        }
      );

      return response.data;
    } catch (error) {
      console.error('Error checking order status:', error.response?.data || error.message);
      throw error;
    }
  }
}

module.exports = PaymentService;