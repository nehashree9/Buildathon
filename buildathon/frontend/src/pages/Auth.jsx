import React, { useState } from 'react';
import api from '../services/api.js';
import { useNavigate } from 'react-router-dom';

export default function Auth() {
	const [isSignup, setIsSignup] = useState(false);
	const [role, setRole] = useState('Donor');
	const [form, setForm] = useState({ name: '', email: '', password: '' });
	const navigate = useNavigate();

	async function handleSubmit(e) {
		e.preventDefault();
		try {
			const endpoint = isSignup ? '/auth/signup' : '/auth/login';
			const payload = isSignup ? { ...form, role } : { email: form.email, password: form.password };
			const { data } = await api.post(endpoint, payload);
			localStorage.setItem('token', data.token);
			const r = data.user?.role || role;
			if (r === 'Donor') navigate('/dashboard/donor');
			if (r === 'NGO') navigate('/dashboard/ngo');
			if (r === 'Volunteer') navigate('/dashboard/volunteer');
			if (r === 'Admin') navigate('/dashboard/admin');
		} catch (err) {
			alert(err.response?.data?.message || 'Authentication failed');
		}
	}

	return (
		<div className="max-w-md mx-auto px-4 py-12">
			<div className="card">
				<h2 className="text-xl font-semibold mb-4">{isSignup ? 'Create account' : 'Welcome back'}</h2>
				<div className="flex gap-2 mb-4">
					<button className={`btn ${role === 'Donor' ? 'btn-primary' : ''}`} onClick={() => setRole('Donor')}>Donor</button>
					<button className={`btn ${role === 'NGO' ? 'btn-primary' : ''}`} onClick={() => setRole('NGO')}>NGO</button>
					<button className={`btn ${role === 'Volunteer' ? 'btn-primary' : ''}`} onClick={() => setRole('Volunteer')}>Delivery</button>
				</div>
				<form onSubmit={handleSubmit} className="grid gap-3">
					{isSignup && (
						<input className="border rounded-xl px-3 py-2" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
					)}
					<input className="border rounded-xl px-3 py-2" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
					<input className="border rounded-xl px-3 py-2" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
					<button className="btn btn-primary w-full" type="submit">{isSignup ? 'Sign Up' : 'Sign In'}</button>
				</form>
				<button className="mt-3 text-sm text-brandGreen" onClick={() => setIsSignup(!isSignup)}>
					{isSignup ? 'Have an account? Sign In' : "New here? Create an account"}
				</button>
			</div>
		</div>
	);
} 