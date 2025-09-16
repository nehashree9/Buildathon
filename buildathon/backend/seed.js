import dotenv from 'dotenv';
import { connectToDatabase } from './src/config/db.js';
import User from './src/models/User.js';
import Donation from './src/models/Donation.js';

dotenv.config();

async function run() {
	await connectToDatabase();
	await User.deleteMany({});
	await Donation.deleteMany({});

	const [admin, donor, ngo, volunteer] = await User.create([
		{ name: 'Admin', email: 'admin@example.com', password: 'password', role: 'Admin' },
		{ name: 'Good Eats', email: 'donor@example.com', password: 'password', role: 'Donor' },
		{ name: 'Helping Hands NGO', email: 'ngo@example.com', password: 'password', role: 'NGO' },
		{ name: 'Delivery Hero', email: 'vol@example.com', password: 'password', role: 'Volunteer' },
	]);

	await Donation.create([
		{
			donor: donor._id,
			type: 'Cooked Meals',
			quantity: '25 plates',
			location: { address: 'Downtown', lat: 0, lng: 0 },
			expiryTime: new Date(Date.now() + 1000 * 60 * 60 * 6),
			status: 'Pending',
		},
		{
			donor: donor._id,
			type: 'Bread & Fruits',
			quantity: '15 packs',
			location: { address: 'Main Street', lat: 0, lng: 0 },
			expiryTime: new Date(Date.now() + 1000 * 60 * 60 * 12),
			status: 'Accepted',
			acceptedBy: ngo._id,
			assignedTo: volunteer._id,
		},
	]);

	console.log('Seeded sample data');
	process.exit(0);
}

run().catch((e) => {
	console.error(e);
	process.exit(1);
}); 