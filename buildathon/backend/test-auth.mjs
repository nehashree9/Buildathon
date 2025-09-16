const base = 'http://localhost:5000/api';

async function run() {
	const payload = { name: 'riya', email: 'riya@gmail.com', password: 'password', role: 'Donor' };

	try {
		const r = await fetch(`${base}/auth/signup`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload),
		});
		const text = await r.text();
		console.log('SIGNUP status', r.status);
		console.log(text);
	} catch (e) {
		console.error('SIGNUP error', e);
	}

	try {
		const r = await fetch(`${base}/auth/login`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email: 'riya@gmail.com', password: 'password' }),
		});
		const text = await r.text();
		console.log('LOGIN status', r.status);
		console.log(text);
	} catch (e) {
		console.error('LOGIN error', e);
	}
}

run();


