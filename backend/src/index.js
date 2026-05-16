const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// 路由
const userRoutes = require('./routes/user');
const aiRoutes = require('./routes/ai');

app.use('/api/user', userRoutes);
app.use('/api/ai', aiRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.use((err, req, res, next) => {
  console.error('[Error:', new Date().toISOString() + ']', err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || '系统内部异常'
  });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`🚀 Backend Server running on port ${PORT}`);
});
