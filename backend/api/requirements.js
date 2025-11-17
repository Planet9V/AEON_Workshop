const express = require('express');
const router = express.Router();
const requirements = require('../data/requirements.json');

// Get requirements based on Security Level
router.get('/:sl', (req, res) => {
  const { sl } = req.params;
  const filteredRequirements = requirements.filter(r => r.sl <= parseInt(sl));
  res.json(filteredRequirements);
});

module.exports = router;
