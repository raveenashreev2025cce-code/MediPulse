
import express from 'express';
import userRoutes from './routes/UserRoutes.js';;


const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to MediPulse API'
    });
});
app.use('/api/users', userRoutes);

export default app;
