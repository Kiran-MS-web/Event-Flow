import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, CalendarDays, Award, Settings, Search } from 'lucide-react';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    if (!user) return null;

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const navItems = user.role === 'admin' ? [
        { path: '/', label: 'Overview', icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/events', label: 'Manage Events', icon: <CalendarDays className="w-5 h-5" /> }
    ] : [
        { path: '/', label: 'My Journey', icon: <LayoutDashboard className="w-5 h-5" /> },
        { path: '/browse', label: 'Browse Events', icon: <Search className="w-5 h-5" /> },
        { path: '/achievements', label: 'Trophy Room', icon: <Award className="w-5 h-5" /> },
        { path: '/profile', label: 'Profile', icon: <Settings className="w-5 h-5" /> }
    ];

    return (
        <aside className="w-64 bg-[var(--bg-surface)] border-r border-[var(--border)] h-screen sticky top-0 flex flex-col hidden md:flex shrink-0">
            {/* Logo */}
            <div className="h-20 flex items-center px-6 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-[var(--accent)] flex items-center justify-center">
                        <CalendarDays className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-display font-bold text-xl tracking-wide text-white">EVENTFLOW</span>
                </div>
            </div>

            {/* User Profile */}
            <div className="p-6 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img 
                            src={`https://picsum.photos/seed/${user.name.replace(/\s+/g, '')}/60/60`} 
                            alt="Avatar" 
                            className="w-12 h-12 rounded-full border border-[var(--border)] object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-[var(--green)] rounded-full border-2 border-[var(--bg-surface)]"></div>
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold text-white truncate">{user.name}</p>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider border border-[var(--border)]">
                            {user.role}
                        </span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-6 space-y-1">
                {navItems.map(item => {
                    const isActive = location.pathname === item.path;
                    return (
                        <Link 
                            key={item.path} 
                            to={item.path}
                            className={`flex items-center gap-3 px-6 py-3 transition-colors ${
                                isActive 
                                ? 'text-[var(--accent)] bg-[var(--accent-glow)] border-l-2 border-[var(--accent)]' 
                                : 'text-[var(--text-muted)] hover:text-white hover:bg-[var(--bg-elevated)] border-l-2 border-transparent'
                            }`}
                        >
                            {item.icon}
                            <span className="font-medium text-sm">{item.label}</span>
                        </Link>
                    )
                })}
            </nav>

            {/* Mini Countdown Widget */}
            <div className="p-6">
                <div className="bg-[var(--bg-elevated)] rounded-xl p-4 border border-[var(--border)] relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-glow)] to-transparent opacity-20"></div>
                    <p className="text-xs text-[var(--text-muted)] font-semibold uppercase tracking-widest mb-2 relative z-10">Next Event</p>
                    <div className="flex items-end gap-2 relative z-10">
                        <span className="text-3xl font-display font-bold text-white">04</span>
                        <span className="text-sm text-[var(--text-dim)] mb-1">Days</span>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] mt-1 truncate relative z-10">Tech Symposium 2026</p>
                </div>
            </div>

            {/* Logout */}
            <div className="p-6 border-t border-[var(--border)]">
                <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 text-[var(--text-muted)] hover:text-[var(--red)] transition-colors w-full"
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium text-sm">Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
