import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { Shield, Users, ShoppingBag, Loader2, Phone, Lock } from 'lucide-react';

const LandingPage = () => {
    const navigate = useNavigate();
    const [authMode, setAuthMode] = useState('login');
    const [formData, setFormData] = useState({
        email: '',
        phone: '',
        password: '',
        role: 'customer',
        otp: ''
    });
    const [step, setStep] = useState(1); // 1: Form, 2: OTP (Login Only)
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            // Direct registration without OTP
            await api.post('/auth/register', {
                email: formData.email,
                phone: formData.phone,
                password: formData.password,
                role: formData.role
            });
            // Switch to login mode implies success
            setAuthMode('login');
            setError('Registration successful! Please login with your phone number.');
            setFormData({ ...formData, password: '' }); // Clear password
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleLoginInit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            await api.post('/auth/login-otp-init', {
                phone: formData.phone
            });
            setStep(2); // Move to OTP entry
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const handleLoginVerify = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const { data } = await api.post('/auth/login-otp-verify', {
                phone: formData.phone,
                otp: formData.otp
            });
            localStorage.setItem('token', data.token);
            navigate(`/dashboard/${data.role}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-brand-dark">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/artisan-bg.png"
                        alt="Handicraft Artisan"
                        className="w-full h-full object-cover opacity-60 filter brightness-75"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 to-brand-dark"></div>
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-brand-gold drop-shadow-lg">
                        Handicraft Haven
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-200 font-light mb-8 max-w-2xl mx-auto">
                        Preserving Heritage, Empowering Artisans.
                    </p>
                </div>
            </section>

            {/* Auth Section */}
            <section className="py-24 px-4 bg-gradient-to-t from-black to-brand-dark flex flex-col items-center" id="auth">
                <div className="w-full max-w-md bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl overflow-hidden p-8">
                    <div className="flex border-b border-gray-700 mb-8">
                        <button
                            className={`flex-1 pb-4 text-center font-semibold transition-colors ${authMode === 'login' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-gray-400 hover:text-white'}`}
                            onClick={() => { setAuthMode('login'); setStep(1); setError(''); }}
                        >
                            Login
                        </button>
                        <button
                            className={`flex-1 pb-4 text-center font-semibold transition-colors ${authMode === 'register' ? 'text-brand-gold border-b-2 border-brand-gold' : 'text-gray-400 hover:text-white'}`}
                            onClick={() => { setAuthMode('register'); setStep(1); setError(''); }}
                        >
                            Register
                        </button>
                    </div>

                    {error && (
                        <div className={`p-3 rounded-lg mb-6 text-sm ${error.includes('successful') ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-100 border border-red-500'}`}>
                            {error}
                        </div>
                    )}

                    {/* Login Form (Phone -> OTP) */}
                    {authMode === 'login' && step === 1 && (
                        <form onSubmit={handleLoginInit} className="space-y-4">
                            <div>
                                <label className="block text-sm text-gray-400 mb-1">Phone Number</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        required
                                        className="w-full bg-gray-900/50 border border-gray-600 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                                        placeholder="+91 9876543210"
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-gold hover:bg-yellow-600 text-brand-dark font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Get OTP'}
                            </button>
                        </form>
                    )}

                    {/* OTP Verification Step (Login Only) */}
                    {step === 2 && (
                        <form onSubmit={handleLoginVerify} className="space-y-4">
                            <div className="text-center mb-6">
                                <Shield className="w-12 h-12 text-brand-gold mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-white">Verify Phone</h3>
                                <p className="text-sm text-gray-400 mt-2">Enter OTP sent to {formData.phone}</p>
                                <p className="text-xs text-gray-600 mt-1 italic">(In Mock Mode: check terminal)</p>
                            </div>

                            <input
                                type="text"
                                name="otp"
                                required
                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-center text-2xl tracking-[1em] text-white focus:outline-none focus:border-brand-gold"
                                placeholder="••••••"
                                maxLength={6}
                                onChange={handleChange}
                            />

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-gold hover:bg-yellow-600 text-brand-dark font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Verify & Login'}
                            </button>

                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full text-sm text-gray-500 hover:text-gray-300 mt-4"
                            >
                                Change Phone Number
                            </button>
                        </form>
                    )}

                    {/* Register Form (No OTP) */}
                    {authMode === 'register' && (
                        <form onSubmit={handleRegister} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'customer' })}
                                    className={`p-2 rounded border text-center transition-all ${formData.role === 'customer' ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'border-gray-600 text-gray-400'}`}
                                >
                                    Customer
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFormData({ ...formData, role: 'artisan' })}
                                    className={`p-2 rounded border text-center transition-all ${formData.role === 'artisan' ? 'bg-brand-gold text-brand-dark border-brand-gold' : 'border-gray-600 text-gray-400'}`}
                                >
                                    Artisan
                                </button>
                            </div>
                            <input
                                type="email"
                                name="email"
                                required
                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-brand-gold outline-none"
                                placeholder="Email Address"
                                onChange={handleChange}
                            />
                            <input
                                type="tel"
                                name="phone"
                                required
                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-brand-gold outline-none"
                                placeholder="Phone Number"
                                onChange={handleChange}
                            />
                            <input
                                type="password"
                                name="password"
                                required
                                className="w-full bg-gray-900/50 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-brand-gold outline-none"
                                placeholder="Password"
                                onChange={handleChange}
                            />
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-brand-primary hover:bg-emerald-600 text-white font-bold py-3 rounded-lg transition-colors flex justify-center items-center"
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Register Now'}
                            </button>
                        </form>
                    )}
                </div>

                <Link to="/admin-login" className="mt-8 flex items-center gap-2 text-gray-500 hover:text-brand-gold transition-colors text-sm">
                    <Lock className="w-4 h-4" />
                    Admin Access
                </Link>
            </section>

            {/* Footer */}
            <footer className="py-8 text-center text-gray-600 text-sm border-t border-gray-800">
                <p>© 2026 Handicraft Haven. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default LandingPage;
