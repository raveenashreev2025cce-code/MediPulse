
/*import express from 'express';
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

import express from 'express';
import userRoutes from './routes/UserRoutes.js';
import pdfRoutes from './routes/PdfRoutes.js';
import doctorRoutes from './routes/DoctorRoutes.js';
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Welcome to MediPulse API'
    });
});

app.use('/api/users', userRoutes);
p.use('/api/doctors', doctorRoutes);
app.use('/api/pdf', pdfRoutes);

export default app;
*/
import express from 'express';
import userRoutes from './routes/UserRoutes.js';
import doctorRoutes from './routes/DoctorRoutes.js';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Welcome to MediPulse API');
});

app.use('/api/users', userRoutes);
app.use('/api/doctors', doctorRoutes);

export default app;