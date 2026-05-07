import { useState } from 'react';
import api from '../utils/api';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, User, AlertCircle, Shield, ArrowRight } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'participant' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/auth/register', formData);
            // On success, redirect to login which is now our Landing page
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    // Grid lines background style similar to Landing page
    const gridStyle = {
        backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        backgroundPosition: 'center center'
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-base)] text-[var(--text-primary)] font-body relative overflow-hidden p-4">
            {/* Animated Background Grid & Radial Glow */}
            <div className="absolute inset-0 z-0 pointer-events-none" style={gridStyle}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)] opacity-10 rounded-full blur-[120px] z-0 pointer-events-none"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-[var(--bg-surface)] p-10 rounded-3xl shadow-2xl border border-[var(--border)] w-full max-w-lg relative z-10"
                style={{ backdropFilter: 'blur(12px)' }}
            >
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-display font-bold text-white tracking-tight">Request Access</h2>
                    <p className="text-[var(--text-muted)] mt-2">Join the EventFlow ecosystem today.</p>
                </div>

                {error && (
                    <div className="mb-6 bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm font-medium">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <p>{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Full Name</label>
                        <div className="relative">
                            <User className="w-5 h-5 text-[var(--text-dim)] absolute left-4 top-1/2 -translate-y-1/2" />
                            <input 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all font-mono text-sm"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Email Address</label>
                        <div className="relative">
                            <Mail className="w-5 h-5 text-[var(--text-dim)] absolute left-4 top-1/2 -translate-y-1/2" />
                            <input 
                                type="email" 
                                required
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all font-mono text-sm"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Password</label>
                        <div className="relative">
                            <Lock className="w-5 h-5 text-[var(--text-dim)] absolute left-4 top-1/2 -translate-y-1/2" />
                            <input 
                                type="password" 
                                required
                                value={formData.password}
                                onChange={e => setFormData({...formData, password: e.target.value})}
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all font-mono text-sm"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Account Type</label>
                        <div className="relative">
                            <Shield className="w-5 h-5 text-[var(--text-dim)] absolute left-4 top-1/2 -translate-y-1/2" />
                            <select 
                                value={formData.role}
                                onChange={e => setFormData({...formData, role: e.target.value})}
                                className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-xl border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all appearance-none font-medium"
                            >
                                <option value="participant">Participant</option>
                                <option value="admin">Organizer / Admin</option>
                            </select>
                        </div>
                    </div>
                    <button 
                        type="submit"
                        className="w-full bg-[var(--accent)] text-white font-bold py-4 rounded-xl hover:bg-indigo-500 active:scale-95 transition-all shadow-lg shadow-indigo-500/20 mt-4 flex items-center justify-center gap-2 group"
                    >
                        Create Account <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
                    Already have an account? <Link to="/login" className="text-[var(--accent)] font-semibold hover:underline">Return to Login</Link>
                </p>
            </motion.div>
        </div>
    );
};

export default Register;
