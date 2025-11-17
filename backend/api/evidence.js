const express = require('express');
const router = express.Router();

// Mock data store
let evidence = [
  { id: 1, requirementId: "SR 1.1", type: "file", name: "Firewall-Config.txt" },
  { id: 2, requirementId: "SR 1.1", type: "link", name: "Jira Ticket #12345" },
];

// Get all evidence for a specific requirement
router.get('/:requirementId', (req, res) => {
  const { requirementId } = req.params;
  const filteredEvidence = evidence.filter(e => e.requirementId === requirementId);
  res.json(filteredEvidence);
});

// Create new evidence
router.post('/', (req, res) => {
  const newEvidence = { ...req.body, id: evidence.length + 1 };
  evidence.push(newEvidence);
  res.status(201).json(newEvidence);
});

// Delete evidence
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    evidence = evidence.filter(e => e.id !== parseInt(id));
    res.status(204).send();
});

module.exports = router;
