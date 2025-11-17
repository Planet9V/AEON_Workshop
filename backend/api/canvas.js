const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all nodes
router.get('/nodes', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM nodes');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

// Create a new node
router.post('/nodes', async (req, res) => {
    try {
        const newNode = req.body;
        const { rows } = await db.query('INSERT INTO nodes(id, position, data) VALUES($1, $2, $3) RETURNING *', [newNode.id, newNode.position, newNode.data]);
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Update a node
router.put('/nodes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedNode = req.body;
        const { rows } = await db.query('UPDATE nodes SET position = $1, data = $2 WHERE id = $3 RETURNING *', [updatedNode.position, updatedNode.data, id]);
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete a node
router.delete('/nodes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM nodes WHERE id = $1', [id]);
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Get all edges
router.get('/edges', async (req, res) => {
    try {
        const { rows } = await db.query('SELECT * FROM edges');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Create a new edge
router.post('/edges', async (req, res) => {
    try {
        const newEdge = req.body;
        const { rows } = await db.query('INSERT INTO edges(id, source, target) VALUES($1, $2, $3) RETURNING *', [newEdge.id, newEdge.source, newEdge.target]);
        res.status(201).json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// Delete an edge
router.delete('/edges/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM edges WHERE id = $1', [id]);
        res.status(204).send();
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
