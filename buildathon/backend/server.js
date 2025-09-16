import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { connectToDatabase } from './src/config/db.js';
import authRoutes from './src/routes/auth.js';
import donationRoutes from './src/routes/donations.js';
import adminRoutes from './src/routes/admin.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
	res.json({ message: 'Smart Food Redistribution API' });
});

app.use('/api/auth', authRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

connectToDatabase()
	.then(() => {
		app.listen(PORT, () => console.log(`API running on port ${PORT}`));
	})
	.catch((err) => {
		console.error('Failed to connect to DB', err);
		process.exit(1);
	}); 