import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function AdminDashboard() {
	const [analytics, setAnalytics] = useState(null);
	const [users, setUsers] = useState([]);
	const [donations, setDonations] = useState([]);

	async function load() {
		const [{ data: a }, { data: u }, { data: d }] = await Promise.all([
			api.get('/admin/analytics'),
			api.get('/admin/users'),
			api.get('/admin/donations'),
		]);
		setAnalytics(a);
		setUsers(u);
		setDonations(d);
	}
	useEffect(() => { load(); }, []);

	async function assignVolunteer(donationId, volunteerId) {
		await api.post(`/donations/${donationId}/assign/${volunteerId}`);
		load();
	}

	const volunteers = users.filter((u) => u.role === 'Volunteer');

	return (
		<div className="max-w-6xl mx-auto px-4 py-8 grid gap-6">
			<h1 className="text-2xl font-semibold">Admin Dashboard</h1>
			{analytics && (
				<div className="card">
					<h2 className="font-semibold mb-3">Analytics</h2>
					<div className="grid md:grid-cols-4 gap-4 text-center">
						<div><div className="text-2xl font-bold text-brandGreen">{analytics.totalDonations}</div><div className="text-gray-600 text-sm">Total Donations</div></div>
						<div><div className="text-2xl font-bold text-brandOrange">{analytics.delivered}</div><div className="text-gray-600 text-sm">Delivered</div></div>
						<div><div className="text-2xl font-bold">{analytics.donors}</div><div className="text-gray-600 text-sm">Donors</div></div>
						<div><div className="text-2xl font-bold">{analytics.ngos}</div><div className="text-gray-600 text-sm">NGOs</div></div>
					</div>
					<div className="h-64 mt-6">
						<ResponsiveContainer>
							<LineChart data={analytics.perDay}>
								<CartesianGrid strokeDasharray="3 3" />
								<XAxis dataKey="_id" />
								<YAxis />
								<Tooltip />
								<Line type="monotone" dataKey="count" stroke="#2ecc71" strokeWidth={3} />
							</LineChart>
						</ResponsiveContainer>
					</div>
				</div>
			)}

			<div className="grid md:grid-cols-2 gap-4">
				<div className="card">
					<h2 className="font-semibold mb-3">Users</h2>
					<ul className="space-y-2 text-sm">
						{users.map((u) => (
							<li key={u._id} className="flex justify-between border rounded-xl px-3 py-2">
								<span>{u.name}</span>
								<span className="text-gray-600">{u.role}</span>
							</li>
						))}
					</ul>
				</div>
				<div className="card">
					<h2 className="font-semibold mb-3">Donations</h2>
					<ul className="space-y-2 text-sm">
						{donations.map((d) => (
							<li key={d._id} className="grid gap-2 border rounded-xl px-3 py-2">
								<div className="flex items-center justify-between">
									<span>{d.type} • {d.quantity}</span>
									<span><StatusBadge status={d.status} /></span>
								</div>
								<div className="text-xs text-gray-600">{d.location?.address}</div>
								<div className="flex items-center gap-2">
									<span className="text-xs text-gray-600">Volunteer:</span>
									{d.assignedTo ? (
										<span className="text-xs">{d.assignedTo.name}</span>
									) : (
										<select className="border rounded-xl px-2 py-1 text-sm" onChange={(e) => assignVolunteer(d._id, e.target.value)} defaultValue="">
											<option value="" disabled>Assign volunteer</option>
											{volunteers.map((v) => (
												<option key={v._id} value={v._id}>{v.name}</option>
											))}
										</select>
									)}
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</div>
	);
} 