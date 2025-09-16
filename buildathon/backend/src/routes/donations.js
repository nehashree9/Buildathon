import express from 'express';
import Donation from '../models/Donation.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Donor: create donation
router.post('/', authenticate, authorize(['Donor', 'Admin']), async (req, res) => {
	try {
		const { type, quantity, location, expiryTime } = req.body;
		const donation = await Donation.create({ donor: req.user.id, type, quantity, location, expiryTime });
		res.status(201).json(donation);
	} catch (err) {
		res.status(500).json({ message: 'Failed to create donation', error: err.message });
	}
});

// List donations based on role
router.get('/', authenticate, async (req, res) => {
	const role = req.user.role;
	let filter = {};
	if (role === 'Donor') filter = { donor: req.user.id };
	if (role === 'NGO') filter = { status: { $in: ['Pending', 'Accepted'] } };
	if (role === 'Volunteer') filter = { assignedTo: req.user.id };
	const donations = await Donation.find(filter).populate('donor acceptedBy assignedTo', 'name role');
	res.json(donations);
});

// NGO: accept donation
router.post('/:id/accept', authenticate, authorize(['NGO', 'Admin']), async (req, res) => {
	try {
		const donation = await Donation.findByIdAndUpdate(
			req.params.id,
			{ status: 'Accepted', acceptedBy: req.user.id },
			{ new: true }
		).populate('donor acceptedBy assignedTo', 'name role');
		res.json(donation);
	} catch (err) {
		res.status(500).json({ message: 'Failed to accept', error: err.message });
	}
});

// NGO: reject donation
router.post('/:id/reject', authenticate, authorize(['NGO', 'Admin']), async (req, res) => {
	try {
		const donation = await Donation.findByIdAndUpdate(
			req.params.id,
			{ status: 'Rejected', acceptedBy: null, assignedTo: null },
			{ new: true }
		);
		res.json(donation);
	} catch (err) {
		res.status(500).json({ message: 'Failed to reject', error: err.message });
	}
});

// Admin: assign to volunteer
router.post('/:id/assign/:volunteerId', authenticate, authorize(['Admin']), async (req, res) => {
	try {
		const donation = await Donation.findByIdAndUpdate(
			req.params.id,
			{ assignedTo: req.params.volunteerId },
			{ new: true }
		).populate('donor acceptedBy assignedTo', 'name role');
		res.json(donation);
	} catch (err) {
		res.status(500).json({ message: 'Failed to assign', error: err.message });
	}
});

// Volunteer: update status
router.post('/:id/status', authenticate, authorize(['Volunteer', 'Admin']), async (req, res) => {
	const { status } = req.body; // Picked or Delivered
	if (!['Picked', 'Delivered'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
	try {
		const donation = await Donation.findByIdAndUpdate(
			req.params.id,
			{ status },
			{ new: true }
		).populate('donor acceptedBy assignedTo', 'name role');
		res.json(donation);
	} catch (err) {
		res.status(500).json({ message: 'Failed to update status', error: err.message });
	}
});

// Delivery partner: accept or reject delivery, record distance and incentive
router.post('/:id/delivery', authenticate, authorize(['Volunteer', 'Admin']), async (req, res) => {
    const { action, distanceKm, incentive } = req.body;
    if (!['accept', 'reject'].includes(action)) return res.status(400).json({ message: 'Invalid action' });
    try {
        const update = {};
        if (action === 'accept') {
            update.deliveryStatus = 'Accepted';
            if (distanceKm !== undefined) update.distanceKm = distanceKm;
            if (incentive !== undefined) update.incentive = incentive;
        } else {
            update.deliveryStatus = 'Rejected';
        }
        const donation = await Donation.findByIdAndUpdate(
            req.params.id,
            update,
            { new: true }
        ).populate('donor acceptedBy assignedTo', 'name role');
        res.json(donation);
    } catch (err) {
        res.status(500).json({ message: 'Failed to update delivery', error: err.message });
    }
});

export default router; 