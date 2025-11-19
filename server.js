import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import feederRoutes from './routes/feeder.js';
import blockchainRoutes from './routes/blockchain.js';
import db from './db.js'; // ✅ ensures database connects when server starts
import feedRoutes from "./routes/feedRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Routes

app.use('/api/auth', authRoutes);
app.use("/api/feed", feedRoutes);
app.use('/api/feeder', feederRoutes);
app.use('/api/blockchain', blockchainRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

