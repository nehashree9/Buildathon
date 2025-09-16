import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
	return (
		<div>
			<section className="bg-white">
				<div className="max-w-6xl mx-auto px-4 py-16 grid gap-8 md:grid-cols-2 items-center">
					<div>
						<h1 className="text-4xl md:text-5xl font-bold leading-tight">
							Redistribute surplus food. <span className="text-brandGreen">Fight hunger</span> with
							<span className="text-brandOrange"> compassion</span>.
						</h1>
						<p className="mt-4 text-gray-600">Connect donors, NGOs, and delivery partners to serve fresh meals to those in need.</p>
						<div className="mt-6 flex gap-3">
							<Link className="btn btn-primary" to="/auth">Donate Food</Link>
							<Link className="btn btn-secondary" to="/auth">Join as NGO</Link>
						</div>
					</div>
					<div className="card">
						<div className="grid grid-cols-2 gap-4 text-center">
							<div className="p-4">
								<div className="text-3xl font-bold text-brandGreen">25k+</div>
								<div className="text-gray-600">Meals Served</div>
							</div>
							<div className="p-4">
								<div className="text-3xl font-bold text-brandOrange">1.2k</div>
								<div className="text-gray-600">Donors</div>
							</div>
							<div className="p-4">
								<div className="text-3xl font-bold text-brandGreen">350</div>
								<div className="text-gray-600">NGOs</div>
							</div>
							<div className="p-4">
								<div className="text-3xl font-bold text-brandOrange">900</div>
								<div className="text-gray-600">Delivery</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section className="bg-neutral-50">
				<div className="max-w-6xl mx-auto px-4 py-16">
					<h2 className="text-2xl font-semibold mb-6">How it works</h2>
					<div className="grid gap-4 md:grid-cols-3">
						<div className="card">
							<h3 className="font-semibold">1. Donor posts surplus food</h3>
							<p className="text-sm text-gray-600">Type, quantity, location, expiry time.</p>
						</div>
						<div className="card">
							<h3 className="font-semibold">2. Pickup & delivery</h3>
							<p className="text-sm text-gray-600">Delivery partner picks up and updates status.</p>
						</div>
						<div className="card">
							<h3 className="font-semibold">3. NGO distributes meals</h3>
							<p className="text-sm text-gray-600">Meals served to the needy promptly.</p>
						</div>
					</div>
				</div>
			</section>

			<section>
				<div className="max-w-6xl mx-auto px-4 py-16">
					<h2 className="text-2xl font-semibold mb-6">Success stories</h2>
					<div className="grid md:grid-cols-3 gap-4">
						<div className="card text-sm text-gray-700">“Our hostel redistributes food daily now. Seamless!”</div>
						<div className="card text-sm text-gray-700">“We served 500+ meals last month thanks to donors.”</div>
						<div className="card text-sm text-gray-700">“Delivering meals has never been easier and impactful.”</div>
					</div>
				</div>
			</section>
		</div>
	);
} 