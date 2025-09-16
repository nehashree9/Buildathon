import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './index.css';
import RootLayout from './pages/RootLayout.jsx';
import Home from './pages/Home.jsx';
import Auth from './pages/Auth.jsx';
import DonorDashboard from './pages/dashboards/DonorDashboard.jsx';
import NGODashboard from './pages/dashboards/NGODashboard.jsx';
import VolunteerDashboard from './pages/dashboards/VolunteerDashboard.jsx';
import AdminDashboard from './pages/dashboards/AdminDashboard.jsx';
import Contact from './pages/Contact.jsx';
import RoleGuard from './components/RoleGuard.jsx';

const router = createBrowserRouter([
	{
		path: '/',
		element: <RootLayout />,
		children: [
			{ index: true, element: <Home /> },
			{ path: 'auth', element: <Auth /> },
			{ path: 'dashboard/donor', element: (
				<RoleGuard roles={["Donor", "Admin"]}>
					<DonorDashboard />
				</RoleGuard>
			) },
			{ path: 'dashboard/ngo', element: (
				<RoleGuard roles={["NGO", "Admin"]}>
					<NGODashboard />
				</RoleGuard>
			) },
			{ path: 'dashboard/volunteer', element: (
				<RoleGuard roles={["Volunteer", "Admin"]}>
					<VolunteerDashboard />
				</RoleGuard>
			) },
			{ path: 'dashboard/admin', element: (
				<RoleGuard roles={["Admin"]}>
					<AdminDashboard />
				</RoleGuard>
			) },
			{ path: 'contact', element: <Contact /> },
		],
	},
]);

createRoot(document.getElementById('root')).render(<RouterProvider router={router} />); 