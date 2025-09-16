import React, { useState } from 'react';

export default function Contact() {
	const [form, setForm] = useState({ name: '', email: '', message: '' });
	const [submitted, setSubmitted] = useState(false);

	function handleSubmit(e) {
		e.preventDefault();
		setSubmitted(true);
	}

	return (
		<div className="max-w-3xl mx-auto px-4 py-12 grid gap-8">
			<h1 className="text-2xl font-semibold">Contact & Help</h1>

			<div className="card">
				<h2 className="font-semibold mb-3">Frequently Asked Questions</h2>
				<ul className="space-y-3 text-sm text-gray-700">
					<li>
						<strong>How do I donate food?</strong>
						<p>Sign up as a Donor, go to your dashboard, and add a new donation with type, quantity, location, and expiry time.</p>
					</li>
					<li>
						<strong>How are pickups handled?</strong>
						<p>NGOs accept donations and admins assign volunteers who update status from Picked to Delivered.</p>
					</li>
					<li>
						<strong>Is there any cost?</strong>
						<p>No. This platform is free for donors, NGOs, and volunteers.</p>
					</li>
				</ul>
			</div>

			<div className="card">
				<h2 className="font-semibold mb-3">Send us a message</h2>
				{submitted ? (
					<div className="text-brandGreen">Thanks! We received your message and will get back to you shortly.</div>
				) : (
					<form onSubmit={handleSubmit} className="grid gap-3">
						<input className="border rounded-xl px-3 py-2" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
						<input className="border rounded-xl px-3 py-2" type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
						<textarea className="border rounded-xl px-3 py-2" rows="5" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
						<button className="btn btn-primary w-full">Send</button>
					</form>
				)}
			</div>
		</div>
	);
} 