const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// In-memory storage for helpers
let helpers = [];

// GET /helpers - return all helpers
app.get('/helpers', (req, res) => {
  res.json(helpers);
});

// POST /add - add a new helper
app.post('/add', (req, res) => {
  const { name, service, phone, location } = req.body;
  
  if (!name || !service || !phone || !location) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  
  const newHelper = { name, service, phone, location };
  helpers.push(newHelper);
  
  res.redirect('/');
});

// Start server
app.listen(PORT, () => {
  console.log(`Community Help Finder server is running at http://localhost:${PORT}`);
});
