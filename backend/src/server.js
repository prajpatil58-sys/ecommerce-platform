const express = require('express');
const cors = require('cors');
const router = require('./routes');
const { pool } = require('./config/database');

const PORT = process.env.PORT || 8000;

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', router);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'ecommerce-backend' });
});

async function start() {
  try {
    await pool.query('SELECT 1');
    console.log('Database connected');
  } catch (err) {
    console.warn('Database not ready, retrying...', err.message);
    setTimeout(start, 3000);
    return;
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend API running on port ${PORT}`);
  });
}

start();
