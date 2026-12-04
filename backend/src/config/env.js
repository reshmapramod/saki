const dotenv = require('dotenv');

dotenv.config();

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 5000,
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    name: process.env.DB_NAME || 'saki_supermarket',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'dev_customer_jwt_secret_change_me',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    adminSecret: process.env.ADMIN_JWT_SECRET || 'dev_admin_jwt_secret_change_me',
    adminExpiresIn: process.env.ADMIN_JWT_EXPIRES_IN || '1d',
  },
  store: {
    deliveryFee: Number(process.env.DELIVERY_FEE) || 40,
    freeDeliveryThreshold: Number(process.env.FREE_DELIVERY_THRESHOLD) || 499,
    maxItemQuantity: Number(process.env.MAX_ITEM_QUANTITY) || 10,
  },
};

module.exports = env;
