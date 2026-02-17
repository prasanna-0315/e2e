import React from 'react';
import { Shield, AlertTriangle, Users, FileText, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin-login');
    };

    return (
        <div className="min-h-screen bg-slate-900 text-gray-100 flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-950 flex flex-col border-r border-slate-800">
                <div className="p-6">
                    <h1 className="text-xl font-bold tracking-wider text-blue-400">ADMIN PANEL</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <div className="text-xs font-semibold text-slate-500 mb-2 px-3">VERIFICATION</div>
                    <NavItem icon={<Users />} label="Artisans" active />
                    <NavItem icon={<Package />} label="Products" />

                    <div className="text-xs font-semibold text-slate-500 mt-6 mb-2 px-3">MONITORING</div>
                    <NavItem icon={<AlertTriangle />} label="Disputes" alert />
                    <NavItem icon={<Shield />} label="Fraud Alert" />
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-bold">Artisan Verification Queue</h2>
                    <button onClick={handleLogout} className="text-sm text-slate-400 hover:text-white border border-slate-700 px-4 py-2 rounded">
                        Exit Panel
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                    <MetricCard title="Pending Approvals" value="28" color="text-yellow-400" />
                    <MetricCard title="Total Artisans" value="1,402" color="text-blue-400" />
                    <MetricCard title="Disputes Open" value="5" color="text-red-400" />
                    <MetricCard title="Platform Revenue" value="$45k" color="text-green-400" />
                </div>

                <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-slate-900/50 text-slate-400 text-sm uppercase">
                            <tr>
                                <th className="p-4">Artisan Name</th>
                                <th className="p-4">Craft Type</th>
                                <th className="p-4">Documents</th>
                                <th className="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-700">
                            {[1, 2, 3].map(i => (
                                <tr key={i} className="hover:bg-slate-700/50 transition-colors">
                                    <td className="p-4 font-medium">Rahul Verma</td>
                                    <td className="p-4 text-slate-300">Wood Carving</td>
                                    <td className="p-4 text-blue-400 underline cursor-pointer">View ID Proof</td>
                                    <td className="p-4 flex gap-2">
                                        <button className="p-1 text-green-400 hover:bg-green-400/10 rounded"><CheckCircle size={20} /></button>
                                        <button className="p-1 text-red-400 hover:bg-red-400/10 rounded"><XCircle size={20} /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active, alert }) => (
    <button className={`flex items-center justify-between w-full p-3 rounded-lg transition-colors group ${active ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800 text-slate-400'}`}>
        <div className="flex items-center gap-3">
            {React.cloneElement(icon, { size: 18 })}
            <span>{label}</span>
        </div>
        {alert && <div className="w-2 h-2 rounded-full bg-red-500"></div>}
    </button>
);

const Package = ({ size }) => <Shield size={size} />; // Placeholder

const MetricCard = ({ title, value, color }) => (
    <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
        <p className="text-slate-500 text-xs uppercase font-bold">{title}</p>
        <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
    </div>
);

export default AdminDashboard;
