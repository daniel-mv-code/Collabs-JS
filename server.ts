
import 'dotenv/config';
import app from './src/app';
import { prisma } from './src/config/prisma';

const PORT = process.env.PORT || 5000;

async function startServer(): Promise<void> {
    try {
        await prisma.$connect();

        console.log('Conexion exitosa con PostgreSQL');

        app.listen(PORT, () => {
            console.log(
                `Servidor ControlLabs corriendo en http://localhost:${PORT}`
            );
        });

    } catch (error) {
        console.error('Error al iniciar ControlLabs:', error);
        await prisma.$disconnect();
        process.exit(1);
    }
}

startServer();
