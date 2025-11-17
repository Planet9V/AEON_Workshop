const express = require('express');
const router = express.Router();
const db = require('../db');

// Mock data store
let assets = [
    { id: 1, name: "Boiler 1 PLC", asset_type: "ED", manufacturer: "Siemens", criticality: "Safety" },
    { id: 2, name: "HMI Station", asset_type: "HD", manufacturer: "Rockwell", criticality: "Operational" },
    { id: 3, name: "Core Switch", asset_type: "ND", manufacturer: "Cisco", criticality: "Security" },
];

// Get all assets
router.get('/', (req, res) => {
  res.json(assets);
});

// Get a single asset by ID
router.get('/:id', (req, res) => {
    const asset = assets.find(a => a.id === parseInt(req.params.id));
    if (asset) {
        res.json(asset);
    } else {
        res.status(404).send('Asset not found');
    }
});

// Create a new asset
router.post('/', (req, res) => {
  const newAsset = { ...req.body, id: assets.length + 1 };
  assets.push(newAsset);
  res.status(201).json(newAsset);
});

// Update an asset
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const updatedAsset = req.body;
  assets = assets.map(asset => (asset.id === parseInt(id) ? updatedAsset : asset));
  res.json(updatedAsset);
});

// Delete an asset
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    assets = assets.filter(asset => asset.id !== parseInt(id));
    res.status(204).send();
});

module.exports = router;
