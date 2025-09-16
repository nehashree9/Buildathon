import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function VolunteerDashboard() {
	const [donations, setDonations] = useState([]);
	const [form, setForm] = useState({}); // id -> { distanceKm, incentive }

	async function load() {
		const { data } = await api.get('/donations');
		setDonations(data);
	}
	useEffect(() => { load(); }, []);

	async function updateStatus(id, status) {
		await api.post(`/donations/${id}/status`, { status });
		load();
	}

	async function respondDelivery(id, action) {
		const payload = { action };
		if (action === 'accept') {
			const values = form[id] || {};
			payload.distanceKm = Number(values.distanceKm) || 0;
			payload.incentive = Number(values.incentive) || 0;
		}
		await api.post(`/donations/${id}/delivery`, payload);
		load();
	}

	return (
		<div className="max-w-6xl mx-auto px-4 py-8 grid gap-6">
			<h1 className="text-2xl font-semibold">Delivery Dashboard</h1>
			<div className="grid md:grid-cols-3 gap-4">
				{donations.map((d) => (
					<div key={d._id} className="card">
						<div className="font-semibold">{d.type} • {d.quantity}</div>
						<div className="text-sm text-gray-600">{d.location?.address}</div>
						<div className="text-sm">Status: <StatusBadge status={d.status} /></div>
						<div className="grid grid-cols-2 gap-2 mt-2">
							<input className="border rounded px-2 py-1 text-sm" type="number" step="0.1" placeholder="Distance (km)" value={form[d._id]?.distanceKm || ''} onChange={(e)=>setForm({ ...form, [d._id]: { ...form[d._id], distanceKm: e.target.value } })} />
							<input className="border rounded px-2 py-1 text-sm" type="number" step="0.01" placeholder="Incentive" value={form[d._id]?.incentive || ''} onChange={(e)=>setForm({ ...form, [d._id]: { ...form[d._id], incentive: e.target.value } })} />
						</div>
						<div className="text-xs text-gray-600">Delivery: {d.deliveryStatus || 'Pending'}{typeof d.distanceKm === 'number' ? ` • ${d.distanceKm} km` : ''}{typeof d.incentive === 'number' ? ` • ₹${d.incentive}` : ''}</div>
						<div className="flex gap-2 mt-3">
							<button className="btn" onClick={() => respondDelivery(d._id, 'reject')}>Reject</button>
							<button className="btn btn-primary" onClick={() => respondDelivery(d._id, 'accept')}>Accept</button>
							<button className="btn btn-primary" onClick={() => updateStatus(d._id, 'Picked')}>Mark Picked</button>
							<button className="btn btn-secondary" onClick={() => updateStatus(d._id, 'Delivered')}>Mark Delivered</button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
} 