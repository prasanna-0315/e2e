import React, { useState } from 'react';
import { ShoppingCart, Heart, User, Search, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
    const navigate = useNavigate();
    const [cartCount, setCartCount] = useState(2);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-rose-50 font-sans text-gray-800">
            {/* Sticky Navigation */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-rose-100 px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-display font-bold text-rose-500">Handicraft Haven</h1>

                <div className="flex-1 max-w-md mx-8">
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                        <input
                            type="text"
                            placeholder="Search for pottery, fabrics..."
                            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-rose-400 bg-gray-50"
                        />
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <button className="relative text-gray-600 hover:text-rose-500 transition-colors">
                        <Heart className="w-6 h-6" />
                    </button>
                    <button className="relative text-gray-600 hover:text-rose-500 transition-colors">
                        <ShoppingCart className="w-6 h-6" />
                        <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">{cartCount}</span>
                    </button>
                    <button className="text-gray-600 hover:text-rose-500 transition-colors">
                        <User className="w-6 h-6" />
                    </button>
                    <button onClick={handleLogout} className="text-sm font-medium text-red-500 hover:text-red-600">
                        Sign Out
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-6 py-8">
                {/* Recommendations */}
                <section className="mb-12">
                    <h2 className="text-2xl font-display font-bold mb-6 text-gray-800">Artisan Recommendations</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden group">
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    <img src={`https://source.unsplash.com/random/400x300?craft${item}`} alt="Craft" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg mb-1">Handwoven Basket</h3>
                                    <p className="text-sm text-gray-500 mb-2">By Artisan Priya</p>
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-rose-600">$45.00</span>
                                        <button className="p-2 bg-rose-50 text-rose-600 rounded-full hover:bg-rose-100">
                                            <ShoppingCart className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
};

export default CustomerDashboard;
