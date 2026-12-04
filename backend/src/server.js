const app = require('./app');
const env = require('./config/env');
const { testConnection } = require('./config/db');

async function startServer() {
  const dbStatus = await testConnection();
  if (dbStatus.connected) {
    console.log(`[DB] Connected to MySQL database "${env.db.name}"`);
  } else {
    console.warn(`[DB] MySQL not connected yet (${dbStatus.error}). Server will still start.`);
  }

  app.listen(env.port, () => {
    console.log(`[API] SAKI SUPERMARKET server running at http://localhost:${env.port}`);
  });
}

startServer();
