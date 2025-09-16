import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import User from '../models/User.js';
import Donation from '../models/Donation.js';

const router = express.Router();

router.use(authenticate, authorize(['Admin']));

router.get('/users', async (req, res) => {
	const users = await User.find().select('-password');
	res.json(users);
});

router.get('/donations', async (req, res) => {
	const donations = await Donation.find().populate('donor acceptedBy assignedTo', 'name role');
	res.json(donations);
});

router.get('/analytics', async (req, res) => {
	const totalDonations = await Donation.countDocuments();
	const delivered = await Donation.countDocuments({ status: 'Delivered' });
	const donors = await User.countDocuments({ role: 'Donor' });
	const ngos = await User.countDocuments({ role: 'NGO' });
	const volunteers = await User.countDocuments({ role: 'Volunteer' });
	const perDay = await Donation.aggregate([
		{ $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, count: { $sum: 1 } } },
		{ $sort: { _id: 1 } },
	]);
	res.json({ totalDonations, delivered, donors, ngos, volunteers, perDay });
});

export default router; 