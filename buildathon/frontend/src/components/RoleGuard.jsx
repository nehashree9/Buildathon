import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../services/jwt.js';

export default function RoleGuard({ roles = [], children }) {
	const user = getCurrentUser();
	if (!user) return <Navigate to="/auth" replace />;
	if (roles.length && !roles.includes(user.role)) return <Navigate to="/" replace />;
	return children;
} 