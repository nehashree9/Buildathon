import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function DonorDashboard() {
	const [donations, setDonations] = useState([]);
	const [form, setForm] = useState({ type: '', quantity: '', address: '', expiryTime: '' });

	async function load() {
		const { data } = await api.get('/donations');
		setDonations(data);
	}
	useEffect(() => {
		load();
	}, []);

	async function createDonation(e) {
		e.preventDefault();
		await api.post('/donations', {
			type: form.type,
			quantity: form.quantity,
			location: { address: form.address },
			expiryTime: form.expiryTime,
		});
		setForm({ type: '', quantity: '', address: '', expiryTime: '' });
		load();
	}

	return (
		<div className="max-w-6xl mx-auto px-4 py-8 grid gap-8">
			<h1 className="text-2xl font-semibold">Donor Dashboard</h1>
			<div className="card">
				<h2 className="font-semibold mb-3">Add Food Donation</h2>
				<form onSubmit={createDonation} className="grid md:grid-cols-4 gap-3">
					<input className="border rounded-xl px-3 py-2" placeholder="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
					<input className="border rounded-xl px-3 py-2" placeholder="Quantity" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} />
					<input className="border rounded-xl px-3 py-2" placeholder="Pickup Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
					<input className="border rounded-xl px-3 py-2" type="datetime-local" value={form.expiryTime} onChange={(e) => setForm({ ...form, expiryTime: e.target.value })} />
					<button className="btn btn-primary">Create</button>
				</form>
			</div>

			<div className="grid md:grid-cols-3 gap-4">
				{donations.map((d) => (
					<div key={d._id} className="card">
						<div className="font-semibold">{d.type} • {d.quantity}</div>
						<div className="text-sm text-gray-600">{d.location?.address}</div>
						<div className="text-sm flex items-center gap-2">Status: <StatusBadge status={d.status} /></div>
						<div className="text-xs text-gray-600">Delivery: {d.deliveryStatus || 'Pending'}{typeof d.distanceKm === 'number' ? ` • ${d.distanceKm} km` : ''}{typeof d.incentive === 'number' ? ` • ₹${d.incentive}` : ''}</div>
					</div>
				))}
			</div>
		</div>
	);
} 