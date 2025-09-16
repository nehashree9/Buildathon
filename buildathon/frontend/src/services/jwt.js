export function getToken() {
	return localStorage.getItem('token') || '';
}

export function decodeJwt(token) {
	try {
		const parts = token.split('.');
		if (parts.length !== 3) return null;
		const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
		const json = decodeURIComponent(
			atob(base64)
				.split('')
				.map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
				.join('')
		);
		return JSON.parse(json);
	} catch (e) {
		return null;
	}
}

export function getCurrentUser() {
	const token = getToken();
	if (!token) return null;
	const payload = decodeJwt(token);
	if (!payload) return null;
	return { id: payload.id, role: payload.role, name: payload.name, email: payload.email };
}

export function isAuthenticated() {
	return !!getToken();
} 