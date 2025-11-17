const { query } = require('./db');

async function initDb() {
  const createNodesTable = `
    CREATE TABLE IF NOT EXISTS nodes (
      id TEXT PRIMARY KEY,
      position JSONB,
      data JSONB
    );
  `;

  const createEdgesTable = `
    CREATE TABLE IF NOT EXISTS edges (
      id TEXT PRIMARY KEY,
      source TEXT,
      target TEXT
    );
  `;

  try {
    await query(createNodesTable);
    console.log('Nodes table created successfully.');
    await query(createEdgesTable);
    console.log('Edges table created successfully.');
  } catch (err) {
    console.error('Error initializing database:', err);
  }
}

initDb();
