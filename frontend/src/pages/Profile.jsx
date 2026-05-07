import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { User, Mail, Calendar, Hash, Edit3 } from 'lucide-react';
import culturalImg from '../assets/cultural_night.png';
import techImg from '../assets/hackathon.png';
import sportsImg from '../assets/sports.png';
import symposiumImg from '../assets/tech_symposium.png';
import artImg from '../assets/art.png';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [registrations, setRegistrations] = useState([]);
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
        const fetchRegistrations = async () => {
            try {
                const res = await api.get('/registrations/my');
                setRegistrations(res.data.filter(r => r.status === 'registered'));
            } catch (error) {
                console.error("Failed to fetch registrations", error);
            } finally {
                setTimeout(() => setLoading(false), 600);
            }
        };
        fetchRegistrations();
    }, []);

    // Mock Heatmap Data
    const days = Array.from({ length: 60 }, (_, i) => Math.floor(Math.random() * 4)); // 0-3 intensity

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-6 py-10 space-y-8 animate-pulse">
                <div className="h-64 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border)]"></div>
                <div className="h-40 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-6 py-10 space-y-12">
            
            {/* Profile Header */}
            <div className="relative bg-[var(--bg-surface)] rounded-3xl overflow-hidden border border-[var(--border)] shadow-xl fade-up">
                <div className="h-32 bg-gradient-to-r from-[var(--accent)] to-indigo-900 relative">
                    <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/header/800/200')] mix-blend-overlay opacity-30 object-cover"></div>
                </div>
                <div className="px-8 pb-8">
                    <div className="flex flex-col md:flex-row gap-6 items-end md:items-center -mt-12 md:-mt-16 mb-6">
                        <div className="relative z-10">
                            <img 
                                src={`https://picsum.photos/seed/${user.name.replace(/\s+/g, '')}/160/160`} 
                                className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border-4 border-[var(--bg-surface)] object-cover shadow-2xl bg-[var(--bg-base)]"
                            />
                            <div className="absolute bottom-2 right-2 w-4 h-4 bg-[var(--green)] rounded-full border-2 border-[var(--bg-surface)]"></div>
                        </div>
                        <div className="flex-1 mt-4 md:mt-0 pt-16 md:pt-0">
                            <h1 className="text-3xl font-display font-bold text-white mb-1">{user.name}</h1>
                            <p className="text-[var(--text-muted)] font-mono text-sm uppercase tracking-wider">{user.role}</p>
                        </div>
                        <button className="flex items-center gap-2 bg-[var(--bg-elevated)] border border-[var(--border)] text-white px-4 py-2 rounded-xl font-semibold hover:border-[var(--text-dim)] transition-colors text-sm self-start md:self-auto mt-4 md:mt-0">
                            <Edit3 className="w-4 h-4" /> Edit Profile
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                        <div className="flex items-center gap-3 p-4 bg-[var(--bg-base)] border border-[var(--border)] rounded-xl">
                            <Mail className="w-5 h-5 text-[var(--accent)]" />
                            <div>
                                <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-semibold">Email</p>
                                <p className="text-sm font-medium text-white">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-[var(--bg-base)] border border-[var(--border)] rounded-xl">
                            <User className="w-5 h-5 text-[var(--accent)]" />
                            <div>
                                <p className="text-xs text-[var(--text-dim)] uppercase tracking-wider font-semibold">Account ID</p>
                                <p className="text-sm font-mono text-white">#{user.id.toString().padStart(6, '0')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Event Timeline (Horizontal) */}
            <div className="space-y-4 fade-up" style={{ animationDelay: '0.1s' }}>
                <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[var(--accent)]" /> Event Timeline
                </h2>
                
                <div className="relative">
                    {/* Horizontal Line */}
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-[var(--border)] -translate-y-1/2 hidden md:block z-0"></div>
                    
                    <div className="flex overflow-x-auto pb-6 pt-4 gap-6 snap-x hide-scrollbar relative z-10">
                        {registrations.length > 0 ? registrations.map((reg, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + (idx * 0.1) }}
                                key={reg.registration_id} 
                                className="snap-start shrink-0 w-64 bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl p-4 flex flex-col gap-4 shadow-lg hover:border-[var(--accent)] transition-colors relative"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[var(--accent)] hidden md:block ring-4 ring-[var(--bg-base)]"></div>

                                <div className="h-32 rounded-xl overflow-hidden">
                                    <img 
                                        src={getEventImage(reg.event_id)} 
                                        className="w-full h-full object-cover" 
                                    />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white font-display mb-1 truncate">{reg.event_name}</h3>
                                    <p className="text-xs text-[var(--text-muted)] font-mono">{new Date(reg.date).toLocaleDateString()}</p>
                                </div>
                            </motion.div>
                        )) : (
                            <div className="w-full p-8 border border-[var(--border)] border-dashed rounded-2xl text-center bg-[var(--bg-surface)]">
                                <p className="text-[var(--text-muted)]">No event history found.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Activity Heatmap Mock */}
            <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl p-6 fade-up" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-lg font-display font-bold text-white mb-6 flex items-center gap-2">
                    <Hash className="w-4 h-4 text-[var(--accent)]" /> Activity Map
                </h2>
                <div className="flex flex-wrap gap-1 md:gap-2">
                    {days.map((intensity, i) => (
                        <div 
                            key={i} 
                            className={`w-3 h-3 md:w-4 md:h-4 rounded-sm transition-colors ${
                                intensity === 0 ? 'bg-[var(--bg-base)]' :
                                intensity === 1 ? 'bg-indigo-900/40' :
                                intensity === 2 ? 'bg-[var(--accent)] opacity-60' :
                                'bg-[var(--accent)]'
                            } hover:ring-2 ring-white/50 cursor-pointer`}
                            title={`Activity level: ${intensity}`}
                        ></div>
                    ))}
                </div>
                <div className="flex items-center justify-end gap-2 mt-4 text-xs font-mono text-[var(--text-dim)]">
                    <span>Less</span>
                    <div className="flex gap-1">
                        <div className="w-3 h-3 rounded-sm bg-[var(--bg-base)]"></div>
                        <div className="w-3 h-3 rounded-sm bg-indigo-900/40"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--accent)] opacity-60"></div>
                        <div className="w-3 h-3 rounded-sm bg-[var(--accent)]"></div>
                    </div>
                    <span>More</span>
                </div>
            </div>

        </div>
    );
};

export default Profile;
