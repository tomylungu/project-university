// packages/server-mock/index.js
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// simple in-memory listings
let listings = [
  { id: '1', title: 'Calculus textbook', price: 120, owner: 'alice@unilus.edu.zm', type: 'book' }
];

app.get('/api/listings', (req, res) => {
  res.json(listings);
});

app.post('/api/mock-payment', (req, res) => {
  // req.body: { amount, buyer, seller, listingId }
  // simulate success
  res.json({ success: true, txnId: `mock_${Date.now()}` });
});

app.post('/api/listings', (req, res) => {
  const item = { id: String(Date.now()), ...req.body };
  listings.unshift(item);
  res.status(201).json(item);
});

app.listen(PORT, () => {
  console.log(`Mock server running on http://localhost:${PORT}`);
});
