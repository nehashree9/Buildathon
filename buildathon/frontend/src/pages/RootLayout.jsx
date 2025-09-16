import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function RootLayout() {
	return (
		<div className="min-h-screen flex flex-col">
			<header className="bg-white border-b">
				<div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
					<Link className="text-2xl font-semibold" to="/">
						<span className="text-brandGreen">Smart</span>
						<span className="text-brandOrange">Food</span>
					</Link>
					<nav className="flex items-center gap-4 text-sm">
						<Link to="/" className="hover:text-brandGreen">Home</Link>
						<Link to="/contact" className="hover:text-brandGreen">Contact</Link>
						<Link to="/auth" className="btn btn-primary">Sign In</Link>
					</nav>
				</div>
			</header>
			<main className="flex-1">
				<Outlet />
			</main>
			<footer className="border-t">
				<div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600">
					© {new Date().getFullYear()} Smart Food Redistribution
				</div>
			</footer>
		</div>
	);
} 