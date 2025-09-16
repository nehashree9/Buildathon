import React from 'react';

const colorByStatus = {
	Pending: 'bg-gray-100 text-gray-700',
	Accepted: 'bg-blue-100 text-blue-700',
	Picked: 'bg-amber-100 text-amber-800',
	Delivered: 'bg-emerald-100 text-emerald-800',
	Rejected: 'bg-rose-100 text-rose-800',
};

export default function StatusBadge({ status }) {
	const cls = colorByStatus[status] || 'bg-gray-100 text-gray-700';
	return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${cls}`}>{status}</span>;
} 