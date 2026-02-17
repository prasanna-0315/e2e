import React from 'react';
import { Package, BarChart3, MessageCircle, Settings, LogOut, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ArtisanDashboard = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-stone-100 flex font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-stone-900 text-stone-300 flex flex-col fixed h-full">
                <div className="p-6 border-b border-stone-800">
                    <h1 className="text-xl font-display font-bold text-amber-500">Artisan Studio</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <NavItem icon={<Package />} label="Products" active />
                    <NavItem icon={<BarChart3 />} label="Analytics" />
                    <NavItem icon={<MessageCircle />} label="Messages" />
                    <NavItem icon={<Settings />} label="Profile" />
                </nav>
                <div className="p-4 border-t border-stone-800">
                    <button onClick={handleLogout} className="flex items-center gap-3 w-full p-2 text-red-400 hover:bg-stone-800 rounded">
                        <LogOut className="w-5 h-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 p-8">
                <header className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-stone-800">Product Management</h2>
                    <button className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-sm">
                        <Upload className="w-5 h-5" />
                        Add New Product
                    </button>
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <StatCard label="Total Sales" value="$1,240" />
                    <StatCard label="Active Orders" value="12" />
                    <StatCard label="Low Stock Items" value="3" alert />
                </div>

                {/* Inventory Table Placeholder */}
                <div className="bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden">
                    <div className="p-4 bg-stone-50 border-b border-stone-200 font-semibold text-stone-700">Inventory</div>
                    <div className="p-8 text-center text-gray-500">
                        Product list will be integrated here from database.
                    </div>
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active }) => (
    <button className={`flex items-center gap-3 w-full p-3 rounded-lg transition-colors ${active ? 'bg-amber-500/10 text-amber-500' : 'hover:bg-stone-800'}`}>
        {React.cloneElement(icon, { size: 20 })}
        <span>{label}</span>
    </button>
);

const StatCard = ({ label, value, alert }) => (
    <div className={`p-6 rounded-xl bg-white shadow-sm border ${alert ? 'border-red-200 bg-red-50' : 'border-stone-200'}`}>
        <p className="text-sm text-gray-500 text-transform uppercase tracking-wider">{label}</p>
        <p className={`text-2xl font-bold mt-2 ${alert ? 'text-red-600' : 'text-stone-800'}`}>{value}</p>
    </div>
)

export default ArtisanDashboard;
