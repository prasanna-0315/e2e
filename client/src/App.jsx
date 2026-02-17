import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AdminLogin from './pages/AdminLogin';
import CustomerDashboard from './pages/dashboard/CustomerDashboard';
import ArtisanDashboard from './pages/dashboard/ArtisanDashboard';
import AdminDashboard from './pages/dashboard/AdminDashboard';

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-brand-dark text-white font-sans antialiased">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/admin-login" element={<AdminLogin />} />
                    <Route path="/dashboard/customer" element={<CustomerDashboard />} />
                    <Route path="/dashboard/artisan" element={<ArtisanDashboard />} />
                    <Route path="/dashboard/admin" element={<AdminDashboard />} />
                    <Route path="/dashboard/superadmin" element={<AdminDashboard />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
