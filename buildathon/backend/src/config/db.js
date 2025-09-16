import mongoose from 'mongoose';

export async function connectToDatabase() {
	const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/smart_food_redistribution';
	mongoose.set('strictQuery', false);
	await mongoose.connect(mongoUri, {
		serverSelectionTimeoutMS: 10000,
	});
	console.log('Connected to MongoDB');
} 