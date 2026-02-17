import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = ({ role, title }) => {
    const navigate = useNavigate();
    const [profile, setProfile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data } = await api.get('/auth/profile');
                setProfile(data);
            } catch (error) {
                console.error('Failed to fetch profile', error);
                navigate('/');
            }
        };
        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="p-8 min-h-screen bg-slate-50 text-slate-800">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-display text-brand-gold drop-shadow-sm">{title}</h1>
                <button
                    onClick={handleLogout}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors shadow-md"
                >
                    Logout
                </button>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-xl">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Welcome, {profile?.email}</h2>
                <p className="text-gray-600">Role: <span className="capitalize text-brand-primary font-medium">{profile?.role}</span></p>
                <p className="text-gray-600">Phone: {profile?.phone}</p>
                <p className="text-gray-600">Verified: {profile?.isVerified ? 'Yes' : 'No'}</p>

                <div className="mt-8 p-6 bg-slate-100 rounded-lg border border-slate-200">
                    <p className="text-sm text-gray-500">
                        This is the {role} dashboard. Add role-specific features here.
                    </p>
                </div>
            </div>
        </div>
    );
};

export const CustomerDashboard = () => <Dashboard role="customer" title="Customer Dashboard" />;
export const ArtisanDashboard = () => <Dashboard role="artisan" title="Artisan Workspace" />;
export const AdminDashboard = () => <Dashboard role="admin" title="Admin Portal" />;
export const SuperAdminDashboard = () => <Dashboard role="superadmin" title="Super Admin Control" />;
