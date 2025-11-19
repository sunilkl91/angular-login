// Custom JSON Server middleware to handle login endpoint
const jsonServer = require('json-server');
const express = require('express');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// Apply default middlewares (includes body-parser)
server.use(middlewares);

// Explicitly add JSON body parser to ensure req.body is available
server.use(express.json());

// Auth middleware: protect /api/items and return 401 if no token
server.use((req, res, next) => {
  // Only protect GET /api/items
  if (req.method === 'GET' && req.path === '/api/items') {
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];

    if (!authHeader || !authHeader.toString().startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: missing or invalid token' });
    }
  }

  next();
});

// Custom route for login - POST /api/login
server.post('/api/login', (req, res) => {
  // Check if req.body exists
  if (!req.body) {
    return res.status(400).json({ error: 'Request body is missing' });
  }
  
  const { email, password } = req.body;
  
  // Validate required fields
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  if(!(email=="demo@gmail.com" && password=="demo123")) {
    return res.status(400).json({ error: 'Email or password are wrong' });
  }
  
  // Simulate authentication delay
  setTimeout(() => {
    res.json({
      token: `mock_token_${Date.now()}`,
      user: {
        email: email
      }
    });
  }, 500);
});

// Use JSON Server router for other routes
server.use('/api', router);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`JSON Server is running on http://localhost:${PORT}`);
  console.log(`API endpoints:`);
  console.log(`  POST http://localhost:${PORT}/api/login`);
  console.log(`  GET  http://localhost:${PORT}/api/items`);
});

