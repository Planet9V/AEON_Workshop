const express = require('express');
const router = express.Router();
const db = require('../db');

// Mock data stores
let sucData = {};
let impactCategories = [];
let haraRisks = [];

// Get all HARA data
router.get('/', (req, res) => {
  res.json({ sucData, impactCategories, haraRisks });
});

// Save System under Consideration data
router.post('/suc', (req, res) => {
  sucData = req.body;
  res.status(201).json(sucData);
});

// Save Impact Categories
router.post('/impact-categories', (req, res) => {
  impactCategories = req.body;
  res.status(201).json(impactCategories);
});

// Save HARA risks
router.post('/risks', (req, res) => {
  haraRisks = req.body;
  res.status(201).json(haraRisks);
});

module.exports = router;
