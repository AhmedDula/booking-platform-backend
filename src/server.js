const { port } = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');

const start = async () => {
  await connectDB();

  const server = app.listen(port, () => {
    console.log(`[server] Listening on port ${port}`);
  });

  // Fail loudly instead of leaving the process in a half-broken state
  process.on('unhandledRejection', (err) => {
    console.error('[server] Unhandled rejection:', err);
    server.close(() => process.exit(1));
  });
};

start();
