require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3001,
  IMB_CONFIG: {
    BASE_URL: 'https://pay.imb.org.in/api',
    USER_TOKEN: process.env.IMB_USER_TOKEN,
    CREATE_ORDER_ENDPOINT: '/create-order',
    CHECK_STATUS_ENDPOINT: '/check-order-status',
    REDIRECT_URL: process.env.IMB_REDIRECT_URL || 'https://jawalakalyan.net/payment/callback',
  }
};