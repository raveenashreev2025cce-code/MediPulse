
import app from './app.js';
import connectDB from './configuration/db.js';

const PORT = 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`MediPulse server running on port ${PORT}`);
    });
};

startServer();
