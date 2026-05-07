import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Trophy, Star, ChevronRight, Activity, CalendarDays } from 'lucide-react';
import culturalImg from '../assets/cultural_night.png';
import techImg from '../assets/hackathon.png';
import sportsImg from '../assets/sports.png';
import symposiumImg from '../assets/tech_symposium.png';
import artImg from '../assets/art.png';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const [myRegistrations, setMyRegistrations] = useState([]);
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    const getEventImage = (id) => {
        const mapping = {
            1: symposiumImg,
            2: culturalImg,
            3: techImg,
            4: sportsImg,
            5: artImg
        };
        return mapping[id] || `https://picsum.photos/seed/event${id}/400/200`;
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [myRegRes, statsRes] = await Promise.all([
                api.get('/registrations/my'),
                api.get('/analytics/participant')
            ]);
            setMyRegistrations(myRegRes.data);
            setStats(statsRes.data);
        } catch (error) {
            console.error("Failed to fetch dashboard data", error);
        } finally {
            setTimeout(() => setLoading(false), 600); // Simulate skeleton delay
        }
    };

    const xp = (stats?.total_participations || 0) * 10;
    const progress = Math.min((xp % 100), 100);
    const rank = xp >= 100 ? 'Gold' : xp >= 50 ? 'Silver' : 'Bronze';

    const activeEvents = myRegistrations.filter(r => r.status === 'registered' && r.participation_type === 'current');

    if (loading) {
        return (
            <div className="p-8 space-y-8 animate-pulse">
                <div className="h-48 bg-[var(--bg-surface)] rounded-2xl w-full border border-[var(--border)]"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="h-64 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>
                    <div className="h-64 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-12">
            
            {/* Journey Banner */}
            <motion.div 
                className="relative bg-[var(--bg-surface)] rounded-3xl overflow-hidden border border-[var(--border)] shadow-2xl fade-up"
                style={{ animationDelay: '0.0s' }}
            >
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent-glow)] to-transparent pointer-events-none"></div>
                <div className="relative z-10 p-8 flex flex-col md:flex-row items-center gap-8">
                    
                    <div className="shrink-0 relative">
                        <img 
                            src={`https://picsum.photos/seed/${user.name.replace(/\s+/g, '')}/120/120`} 
                            alt="Avatar" 
                            className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-[var(--bg-base)] object-cover shadow-xl"
                        />
                        <div className="absolute -bottom-2 -right-2 bg-[var(--bg-elevated)] text-[var(--gold)] font-display font-bold px-3 py-1 rounded-full border border-[var(--border)] text-sm flex items-center gap-1 shadow-lg">
                            <Trophy className="w-4 h-4" /> {rank}
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-4xl font-display font-bold text-white mb-2">{user.name}</h1>
                        <p className="text-[var(--text-muted)] font-mono text-sm mb-6 uppercase tracking-wider">
                            {stats?.is_fresher ? 'Fresher Explorer' : 'Campus Veteran'}
                        </p>

                        <div className="space-y-3 max-w-md mx-auto md:mx-0">
                            <div className="flex justify-between items-end">
                                <span className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                                    <Star className="w-4 h-4 text-[var(--accent)]" /> {xp} XP Total
                                </span>
                                <span className="text-xs text-[var(--text-muted)] font-mono">Next Rank: {100 - (xp % 100)} XP</span>
                            </div>
                            <div className="w-full h-3 bg-[var(--bg-base)] rounded-full overflow-hidden border border-[var(--border)]">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-[var(--accent)] relative overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-full" style={{ animation: 'shimmer 2s infinite' }}></div>
                                </motion.div>
                            </div>
                        </div>
                    </div>

                    <div className="shrink-0 flex gap-4 mt-6 md:mt-0">
                        <div className="bg-[var(--bg-base)] p-4 rounded-2xl border border-[var(--border)] text-center min-w-[100px]">
                            <p className="text-3xl font-mono font-bold text-[var(--accent)]"><Counter value={stats?.total_participations || 0} /></p>
                            <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold mt-1">Events</p>
                        </div>
                        <div className="bg-[var(--bg-base)] p-4 rounded-2xl border border-[var(--border)] text-center min-w-[100px]">
                            <p className="text-3xl font-mono font-bold text-[var(--gold)]"><Counter value={stats?.total_wins || 0} /></p>
                            <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold mt-1">Wins</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Active Events */}
            <div className="space-y-6 fade-up" style={{ animationDelay: '0.1s' }}>
                <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
                    <Activity className="w-5 h-5 text-[var(--green)]" />
                    <h2 className="text-2xl font-display font-bold text-white">Your Active Events</h2>
                </div>

                {activeEvents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {activeEvents.map((event) => (
                            <div key={event.registration_id} className="card rounded-2xl overflow-hidden group cursor-pointer border border-[var(--border)] hover:border-[var(--accent)] transition-colors">
                                <div className="h-48 relative overflow-hidden">
                                    <img 
                                        src={getEventImage(event.event_id)} 
                                        alt={event.event_name} 
                                        className="w-full h-full object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-500" 
                                    />
                                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-[var(--bg-surface)]/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[var(--border)]">
                                        <div className="w-2 h-2 rounded-full bg-[var(--green)] live-pulse"></div>
                                        <span className="text-xs font-bold text-white uppercase tracking-wider">LIVE</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-surface)] to-transparent opacity-80"></div>
                                </div>
                                <div className="p-6 relative -mt-8 bg-[var(--bg-surface)]">
                                    <h3 className="text-xl font-bold text-white mb-2 font-display">{event.event_name}</h3>
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="text-sm font-mono text-[var(--text-muted)]">{new Date(event.date).toLocaleDateString()}</span>
                                        <span className="text-[var(--accent)] text-sm font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                                            View Details <ChevronRight className="w-4 h-4" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="card p-12 text-center rounded-2xl border border-[var(--border)] border-dashed bg-[var(--bg-surface)]">
                        <div className="w-16 h-16 bg-[var(--bg-elevated)] rounded-full flex items-center justify-center mx-auto mb-4 border border-[var(--border)]">
                            <CalendarDays className="w-8 h-8 text-[var(--text-dim)]" />
                        </div>
                        <p className="text-[var(--text-muted)] font-medium">You have no active events right now.</p>
                        <p className="text-sm text-[var(--text-dim)] mt-2">Check out the Browse tab to discover new opportunities.</p>
                    </div>
                )}
            </div>
            
        </div>
    );
};

// Count-up animation component
const Counter = ({ value }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
        if (value === 0) {
            setCount(0);
            return;
        }
        let start = 0;
        const duration = 800; // ms
        const increment = value / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
                setCount(value);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);
        return () => clearInterval(timer);
    }, [value]);

    return <span>{count}</span>;
};

export default Dashboard;
