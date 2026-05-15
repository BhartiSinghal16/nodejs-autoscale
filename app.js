const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint (used by AWS Load Balancer)
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Home route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Auto-Scaling Node.js API by Bharti Singhal',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'development'
  });
});

// Sample API route
app.get('/api/items', (req, res) => {
  res.json({
    items: [
      { id: 1, name: 'Item One' },
      { id: 2, name: 'Item Two' },
      { id: 3, name: 'Item Three' }
    ]
  });
});

// CPU stress endpoint (to test auto-scaling)
app.get('/api/stress', (req, res) => {
  const start = Date.now();
  while (Date.now() - start < 5000) {
    Math.sqrt(Math.random() * 999999);
  }
  res.json({ message: 'Stress test complete' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;