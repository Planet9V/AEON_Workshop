const express = require('express');
const cors = require('cors');
const canvasRouter = require('./api/canvas');
const haraRouter = require('./api/hara');
const assetsRouter = require('./api/assets');
const requirementsRouter = require('./api/requirements');
const evidenceRouter = require('./api/evidence');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/canvas', canvasRouter);
app.use('/api/hara', haraRouter);
app.use('/api/assets', assetsRouter);
app.use('/api/requirements', requirementsRouter);
app.use('/api/evidence', evidenceRouter);

app.get('/', (req, res) => {
  res.send('Cyber-62443-Assure Backend');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
