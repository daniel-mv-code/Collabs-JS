import express from 'express';
import cors from 'cors';

import apiRoutes from './routes';
import { loggerMiddleware } from './middlewares/logger.middleware';
import { globalErrorHandler } from './middlewares/errorHandler.middleware';

const app = express();

// Middleware de auditoría
app.use(loggerMiddleware);

// Middlewares globales
app.use(cors());
app.use(express.json());

// Rutas principales de la API
app.use('/api/v1', apiRoutes);
// Ruta temporal para probar errores internos

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Ruta no encontrada.'
    });
});

// Manejo global de errores
app.use(globalErrorHandler);

export default app;