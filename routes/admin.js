const { Router } = require('express');
const router = Router();

router.get('/products', (req, res) => {
  res.send('<h1>Admin: products</h1>');
});

router.get('/payments', (req, res) => {
  res.send('<h1>Admin: payments</h1>');
});

module.exports = router;
