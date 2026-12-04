
const express = require('express');
const cors = require('cors');

const healthRoutes = require('./routes/health.routes');

const app = express();

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/v1/health', healthRoutes);

module.exports = app;
