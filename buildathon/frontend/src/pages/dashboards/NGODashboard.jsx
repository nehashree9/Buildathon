import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function NGODashboard() {
	const [donations, setDonations] = useState([]);

	async function load() {
		const { data } = await api.get('/donations');
		setDonations(data);
	}
	useEffect(() => { load(); }, []);

	async function accept(id) {
		await api.post(`/donations/${id}/accept`);
		load();
	}
	async function reject(id) {
		await api.post(`/donations/${id}/reject`);
		load();
	}

	return (
		<div className="max-w-6xl mx-auto px-4 py-8 grid gap-6">
			<h1 className="text-2xl font-semibold">NGO Dashboard</h1>
			<div className="grid md:grid-cols-3 gap-4">
				{donations.map((d) => (
					<div key={d._id} className="card">
						<div className="font-semibold">{d.type} • {d.quantity}</div>
						<div className="text-sm text-gray-600">{d.location?.address}</div>
						<div className="text-sm flex items-center gap-2">Status: <StatusBadge status={d.status} /></div>
						<div className="text-xs text-gray-600">Delivery: {d.deliveryStatus || 'Pending'}{typeof d.distanceKm === 'number' ? ` • ${d.distanceKm} km` : ''}{typeof d.incentive === 'number' ? ` • ₹${d.incentive}` : ''}</div>
						{d.status === 'Pending' && (
							<div className="flex gap-2 mt-3">
								<button className="btn btn-primary" onClick={() => accept(d._id)}>Accept</button>
								<button className="btn btn-secondary" onClick={() => reject(d._id)}>Reject</button>
							</div>
						)}
					</div>
				))}
			</div>
		</div>
	);
} 