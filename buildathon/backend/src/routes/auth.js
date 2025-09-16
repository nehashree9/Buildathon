import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

function signToken(user) {
	return jwt.sign(
		{ id: user._id, role: user.role, name: user.name, email: user.email },
		process.env.JWT_SECRET || 'dev_secret',
		{ expiresIn: '7d' }
	);
}

router.post('/signup', async (req, res) => {
	try {
		const { name, email, password, role, phone, location } = req.body;
		if (!name || !email || !password || !role) return res.status(400).json({ message: 'Missing fields' });
		const exists = await User.findOne({ email });
		if (exists) return res.status(409).json({ message: 'Email already registered' });
		const user = await User.create({ name, email, password, role, phone, location });
		const token = signToken(user);
		return res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
	} catch (err) {
		return res.status(500).json({ message: 'Signup failed', error: err.message });
	}
});

router.post('/login', async (req, res) => {
	try {
		const { email, password } = req.body;
		const user = await User.findOne({ email }).select('+password');
		if (!user) return res.status(401).json({ message: 'Invalid credentials' });
		const match = await user.comparePassword(password);
		if (!match) return res.status(401).json({ message: 'Invalid credentials' });
		const token = signToken(user);
		return res.json({ token, user: { id: user._id, name: user.name, email: user.email, role: user.role } });
	} catch (err) {
		return res.status(500).json({ message: 'Login failed', error: err.message });
	}
});

router.get('/me', authenticate, async (req, res) => {
	const user = await User.findById(req.user.id);
	return res.json({ user });
});

export default router; 