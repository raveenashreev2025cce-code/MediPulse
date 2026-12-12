/*import 'dotenv/config';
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

import express from 'express';

const app = express();

app.get('/users', (req, res) => {
    res.json({
        message: 'User Service Running',
        users: ['Patient 1', 'Patient 2']
    });
});

app.listen(5001, () => {
    console.log('User Service running on 5001');
});
import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './configuration/db.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

connectDB();

const redisClient=createClient({
    url:"redis://localhost:6379"
})
redisClient.on("error",(err)=>
{
    console.log("Redis Error:",err)
})
app.listen(PORT, () => {
    console.log(`MediPulse server running on port ${PORT}`);
});*/
import { createClient } from 'redis';

const redisClient = createClient({
    url: "redis://localhost:6379"
});

redisClient.on("error", (err) => {
    console.log("Redis Error:", err);
});

await redisClient.connect();

console.log("Redis connected successfully");