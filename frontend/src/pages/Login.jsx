import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, AlertCircle, ArrowRight, X } from 'lucide-react';
import culturalImg from '../assets/cultural_night.png';
import techImg from '../assets/hackathon.png';
import sportsImg from '../assets/sports.png';
import symposiumImg from '../assets/tech_symposium.png';
import artImg from '../assets/art.png';
import analyticsImg from '../assets/analytics.png';

const Landing = () => {
    const [isLoginModalOpen, setLoginModalOpen] = useState(false);
    const [loginRole, setLoginRole] = useState('participant'); // 'participant' or 'admin'
    
    // Grid lines background style
    const gridStyle = {
        backgroundImage: `
            linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        backgroundPosition: 'center center'
    };

    return (
        <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)] relative overflow-hidden font-body">
            {/* Animated Background Grid & Radial Glow */}
            <div className="absolute inset-0 z-0 pointer-events-none" style={gridStyle}></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--accent)] opacity-10 rounded-full blur-[120px] z-0 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 pt-24 pb-12">
                {/* Hero Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
                    {/* Left: Typography & CTAs */}
                    <div className="space-y-8">
                        <h1 className="text-6xl lg:text-[72px] leading-[1.05] tracking-tight font-display font-bold text-white uppercase">
                            <span className="block fade-up" style={{ animationDelay: '0.0s' }}>Where Campus</span>
                            <span className="block fade-up text-[var(--accent)]" style={{ animationDelay: '0.1s' }}>Events Come</span>
                            <span className="block fade-up" style={{ animationDelay: '0.2s' }}>Alive</span>
                        </h1>
                        <p className="text-xl text-[var(--text-muted)] max-w-lg fade-up font-body" style={{ animationDelay: '0.3s' }}>
                            Experience a premium, unified platform for registering, managing, and celebrating the vibrant ecosystem of college events.
                        </p>
                        
                        <div className="flex items-center gap-4 fade-up" style={{ animationDelay: '0.4s' }}>
                            <button 
                                onClick={() => { setLoginRole('participant'); setLoginModalOpen(true); }}
                                className="group relative px-8 py-4 bg-[var(--accent)] text-white font-medium rounded-lg overflow-hidden transition-transform active:scale-95"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Student Login <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button 
                                onClick={() => { setLoginRole('admin'); setLoginModalOpen(true); }}
                                className="group px-8 py-4 bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--border-glow)] font-medium rounded-lg flex items-center gap-2 transition-all active:scale-95"
                            >
                                Admin Portal <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[var(--accent)]" />
                            </button>
                        </div>
                    </div>

                    {/* Right: Asymmetric Collage */}
                    <div className="relative h-[500px] hidden lg:block fade-up" style={{ animationDelay: '0.3s' }}>
                        <div className="absolute top-0 right-10 w-[280px] h-[360px] rounded-2xl overflow-hidden border border-[var(--border)] shadow-2xl z-10" style={{ transform: 'rotate(-3deg)' }}>
                            <img src={culturalImg} alt="Cultural" className="w-full h-full object-cover filter brightness-[0.85] saturate-[1.1]" />
                        </div>
                        <div className="absolute bottom-10 left-10 w-[240px] h-[300px] rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl z-20" style={{ transform: 'rotate(4deg)' }}>
                            <img src={techImg} alt="Tech" className="w-full h-full object-cover filter brightness-[0.85] saturate-[1.1]" />
                        </div>
                        <div className="absolute top-20 left-0 w-[200px] h-[260px] rounded-2xl overflow-hidden border border-[var(--border)] shadow-lg z-0" style={{ transform: 'rotate(-8deg)' }}>
                            <img src={sportsImg} alt="Sports" className="w-full h-full object-cover filter brightness-[0.85] saturate-[1.1]" />
                        </div>
                        
                        {/* Floating Stat Card */}
                        <div className="absolute bottom-20 right-0 bg-[var(--bg-surface)] border border-[var(--border)] rounded-xl p-4 shadow-2xl z-30 flex items-center gap-4 backdrop-blur-md" style={{ background: 'rgba(15,15,26,0.8)' }}>
                            <div className="relative">
                                <img src="https://picsum.photos/seed/avatar1/60/60" className="w-12 h-12 rounded-full border-2 border-[var(--bg-surface)] object-cover" />
                                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[var(--green)] rounded-full border-2 border-[var(--bg-surface)]"></div>
                            </div>
                            <div>
                                <p className="text-sm text-[var(--text-muted)] font-medium">New Winner!</p>
                                <p className="font-display font-bold text-[var(--gold)]">Alice won Hackathon</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Strip Marquee */}
            <div className="w-full bg-[var(--bg-surface)] border-y border-[var(--border)] py-4 overflow-hidden relative z-10 flex">
                <motion.div 
                    animate={{ x: [0, -1000] }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="flex whitespace-nowrap items-center gap-16 px-8"
                >
                    <span className="text-lg font-mono font-bold text-[var(--text-primary)]">🎯 247 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Registrations</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--gold)]">🏆 89 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Winners</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--green)]">📅 5 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Active Events</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--text-primary)]">🏫 4 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Departments</span></span>
                    {/* Duplicate for infinite loop */}
                    <span className="text-lg font-mono font-bold text-[var(--text-primary)]">🎯 247 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Registrations</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--gold)]">🏆 89 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Winners</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--green)]">📅 5 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Active Events</span></span>
                    <span className="text-lg font-mono font-bold text-[var(--text-primary)]">🏫 4 <span className="font-body font-normal text-[var(--text-muted)] uppercase tracking-widest text-sm ml-2">Departments</span></span>
                </motion.div>
            </div>

            {/* Feature Cards Row */}
            <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="rounded-xl overflow-hidden border border-[var(--border)] transition-transform hover:-translate-y-2 hover:border-[var(--border-glow)] duration-300" style={{ backdropFilter: 'blur(12px)', background: 'rgba(255,255,255,0.02)' }}>
                        <img src={symposiumImg} className="w-full h-40 object-cover filter brightness-75" />
                        <div className="p-6">
                            <h3 className="font-display font-bold text-xl mb-2">Admin Tools</h3>
                            <p className="text-[var(--text-muted)] text-sm">Powerful controls for event creators. Manage registrations, declare winners, and track live statistics.</p>
                        </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-[var(--border)] transition-transform hover:-translate-y-2 hover:border-[var(--border-glow)] duration-300" style={{ backdropFilter: 'blur(12px)', background: 'rgba(255,255,255,0.02)' }}>
                        <img src={techImg} className="w-full h-40 object-cover filter brightness-75" />
                        <div className="p-6">
                            <h3 className="font-display font-bold text-xl mb-2">Student Dashboard</h3>
                            <p className="text-[var(--text-muted)] text-sm">A personalized hub to discover events, track your journey, and view your achievements and XP.</p>
                        </div>
                    </div>
                    <div className="rounded-xl overflow-hidden border border-[var(--border)] transition-transform hover:-translate-y-2 hover:border-[var(--border-glow)] duration-300" style={{ backdropFilter: 'blur(12px)', background: 'rgba(255,255,255,0.02)' }}>
                        <img src={analyticsImg} className="w-full h-40 object-cover filter brightness-75" />
                        <div className="p-6">
                            <h3 className="font-display font-bold text-xl mb-2">Live Analytics</h3>
                            <p className="text-[var(--text-muted)] text-sm">Real-time data visualization. Track participant growth, popularity metrics, and event success rates.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Login Modal */}
            <AnimatePresence>
                {isLoginModalOpen && (
                    <div className="fixed inset-0 z-50 flex justify-end">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-[8px]"
                            onClick={() => setLoginModalOpen(false)}
                        ></motion.div>
                        
                        <motion.div 
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="relative w-full max-w-md bg-[var(--bg-surface)] h-full border-l border-[var(--border)] shadow-2xl flex flex-col p-8 z-10"
                        >
                            <button 
                                onClick={() => setLoginModalOpen(false)}
                                className="absolute top-6 right-6 text-[var(--text-muted)] hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="mt-12 mb-8">
                                <h2 className="text-3xl font-display font-bold text-white mb-2">
                                    {loginRole === 'admin' ? 'Admin Portal' : 'Welcome Back'}
                                </h2>
                                <p className="text-[var(--text-muted)]">Sign in to your account</p>
                            </div>

                            <LoginForm role={loginRole} />

                            {/* Demo Accounts Suggestion */}
                            <div className="mt-8 pt-6 border-t border-[var(--border)]">
                                <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold mb-4">Demo Accounts</p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)]">
                                        <img src={`https://picsum.photos/seed/${loginRole === 'admin' ? 'admin2' : 'alice'}/40/40`} className="w-10 h-10 rounded-full" />
                                        <div>
                                            <p className="text-sm font-bold text-white">{loginRole === 'admin' ? 'admin@event.com' : 'alice@example.com'}</p>
                                            <p className="text-xs text-[var(--text-muted)]">Password: {loginRole === 'admin' ? 'admin123' : 'password123'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto">
                                {/* Bottom spacing */}
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Extracted form logic to keep clean
const LoginForm = ({ role }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-3 rounded-lg flex items-center gap-2 text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <p>{error}</p>
                </div>
            )}
            
            <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Email Address</label>
                <div className="relative">
                    <Mail className="w-5 h-5 text-[var(--text-dim)] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input 
                        type="email" 
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-lg border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all font-mono text-sm"
                        placeholder="email@example.com"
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
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-[var(--bg-elevated)] text-white rounded-lg border border-[var(--border)] focus:border-[var(--accent)] outline-none transition-all font-mono text-sm"
                        placeholder="••••••••"
                    />
                </div>
            </div>
            
            <button 
                type="submit"
                disabled={loading}
                className="w-full bg-[var(--accent)] text-white font-semibold py-3 rounded-lg hover:bg-indigo-500 active:scale-95 transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {loading ? 'Authenticating...' : 'Sign In'}
            </button>

            <div className="text-center mt-4">
                <p className="text-sm text-[var(--text-muted)]">
                    New to EventFlow? <Link to="/register" className="text-[var(--accent)] font-semibold hover:underline">Create a new account</Link>
                </p>
            </div>
        </form>
    );
};

export default Landing;
