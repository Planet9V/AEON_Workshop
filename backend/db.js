// Mock database
let nodes = [
  { id: '1', position: { x: 0, y: 0 }, data: { label: 'Zone A' } },
  { id: '2', position: { x: 0, y: 100 }, data: { label: 'Zone B' } },
];
let edges = [{ id: 'e1-2', source: '1', target: '2' }];

module.exports = {
  query: async (text, params) => {
    // This is a mock implementation of the query function.
    // It uses in-memory arrays to simulate a database.
    if (text.startsWith('SELECT * FROM nodes')) {
      return { rows: nodes };
    }
    if (text.startsWith('SELECT * FROM edges')) {
      return { rows: edges };
    }
    if (text.startsWith('INSERT INTO nodes')) {
      const newNode = params[0];
      nodes.push(newNode);
      return { rows: [newNode] };
    }
    if (text.startsWith('INSERT INTO edges')) {
        const newEdge = params[0];
        edges.push(newEdge);
        return { rows: [newEdge] };
    }
    if (text.startsWith('UPDATE nodes')) {
        const updatedNode = params[0];
        nodes = nodes.map(node => (node.id === updatedNode.id ? updatedNode : node));
        return { rows: [updatedNode] };
    }
    if (text.startsWith('DELETE FROM nodes')) {
        const id = params[0];
        nodes = nodes.filter(node => node.id !== id);
        return { rows: [] };
    }
    if (text.startsWith('DELETE FROM edges')) {
        const id = params[0];
        edges = edges.filter(edge => edge.id !== id);
        return { rows: [] };
    }
  },
};
