import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { Calendar, Users, BarChart2, Plus, Edit, Trash2, Activity, Medal, Bell } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import culturalImg from '../assets/cultural_night.png';
import techImg from '../assets/hackathon.png';
import sportsImg from '../assets/sports.png';
import symposiumImg from '../assets/tech_symposium.png';
import artImg from '../assets/art.png';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState(null);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    const getEventImage = (id) => {
        const mapping = {
            1: symposiumImg,
            2: culturalImg,
            3: techImg,
            4: sportsImg,
            5: artImg
        };
        return mapping[id] || `https://picsum.photos/seed/event${id}/240/160`;
    };
    
    // Form states
    const [showModal, setShowModal] = useState(false);
    const [showResultModal, setShowResultModal] = useState(false);
    const [currentEvent, setCurrentEvent] = useState(null);
    const [formData, setFormData] = useState({ event_name: '', category: '', description: '', date: '', max_participants: 0 });
    const [resultData, setResultData] = useState({ user_id: '', event_id: '', position: '', year: new Date().getFullYear() });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [statsRes, eventsRes] = await Promise.all([
                api.get('/analytics/admin'),
                api.get('/events')
            ]);
            setStats(statsRes.data);
            setEvents(eventsRes.data.filter(e => e.created_by === user.id));
        } catch (error) {
            console.error("Failed to fetch admin data", error);
        } finally {
            setTimeout(() => setLoading(false), 600); // skeleton sim
        }
    };

    const handleCreateUpdateEvent = async (e) => {
        e.preventDefault();
        try {
            if (currentEvent) {
                await api.put(`/events/${currentEvent.event_id}`, formData);
            } else {
                await api.post('/events', formData);
            }
            setShowModal(false);
            setCurrentEvent(null);
            fetchData();
        } catch (error) {
            alert('Failed to save event');
        }
    };

    const handleDeleteEvent = async (id) => {
        if (window.confirm("Are you sure you want to delete this event? This action cannot be undone.")) {
            try {
                await api.delete(`/events/${id}`);
                fetchData();
            } catch (error) {
                alert('Failed to delete');
            }
        }
    };

    const handleAddResult = async (e) => {
        e.preventDefault();
        try {
            await api.post('/results', resultData);
            setShowResultModal(false);
            alert('Result added successfully');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to add result');
        }
    };

    const openEditModal = (event) => {
        setCurrentEvent(event);
        setFormData({
            event_name: event.event_name,
            category: event.category,
            description: event.description,
            date: event.date.split('T')[0],
            max_participants: event.max_participants
        });
        setShowModal(true);
    };

    if (loading) {
        return (
            <div className="p-8 space-y-8 animate-pulse">
                <div className="h-32 bg-[var(--bg-surface)] rounded-2xl w-full border border-[var(--border)]"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1,2,3].map(i => <div key={i} className="h-32 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-[var(--bg-surface)] rounded-3xl p-8 border border-[var(--border)] shadow-2xl relative overflow-hidden fade-up">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)] opacity-5 blur-[100px] rounded-full pointer-events-none"></div>
                <div className="relative z-10">
                    <h1 className="text-3xl font-display font-bold text-white mb-2">Admin Workspace</h1>
                    <p className="text-[var(--text-muted)] font-body">Manage your events, track participants, and publish results.</p>
                </div>
                <div className="relative z-10 flex items-center gap-4 mt-6 md:mt-0">
                    <button 
                        onClick={() => setShowResultModal(true)}
                        className="flex items-center gap-2 bg-[var(--bg-elevated)] border border-[var(--border)] hover:border-[var(--gold)] text-[var(--gold)] px-5 py-3 rounded-xl font-semibold transition-all active:scale-95"
                    >
                        <Medal className="w-5 h-5" /> Publish Results
                    </button>
                    <button 
                        onClick={() => { setCurrentEvent(null); setFormData({ event_name: '', category: '', description: '', date: '', max_participants: 0 }); setShowModal(true); }}
                        className="flex items-center gap-2 bg-[var(--accent)] text-white hover:bg-indigo-500 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                        <Plus className="w-5 h-5" /> New Event
                    </button>
                </div>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 fade-up" style={{ animationDelay: '0.1s' }}>
                <StatCard icon={<Calendar className="text-[var(--accent)]"/>} title="Events Managed" value={stats?.total_events || 0} trend={[30, 45, 25, 60, 80]} />
                <StatCard icon={<Users className="text-[var(--green)]"/>} title="Total Participants" value={stats?.total_participants || 0} trend={[10, 20, 50, 40, 90]} />
                <StatCard icon={<BarChart2 className="text-[var(--gold)]"/>} title="Avg. Participation" value={stats?.total_events ? Math.round(stats.total_participants / stats.total_events) : 0} trend={[50, 50, 60, 70, 75]} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 fade-up" style={{ animationDelay: '0.2s' }}>
                
                {/* Events Management */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
                            <Activity className="w-5 h-5 text-[var(--accent)]" /> Active Campaigns
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {events.map((event) => (
                            <div key={event.event_id} className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl p-4 flex gap-6 items-center hover:border-[var(--border-glow)] transition-colors group">
                                <div className="w-[120px] h-[80px] rounded-xl overflow-hidden shrink-0 border border-[var(--border)]">
                                    <img src={getEventImage(event.event_id)} className="w-full h-full object-cover filter brightness-[0.85] group-hover:scale-105 transition-transform duration-500" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg text-white font-display mb-1">{event.event_name}</h3>
                                    <div className="flex gap-4 text-xs text-[var(--text-muted)] font-mono">
                                        <span>{new Date(event.date).toLocaleDateString()}</span>
                                        <span className="uppercase tracking-wider text-[var(--accent)]">{event.category}</span>
                                        <span>MAX: {event.max_participants === 0 ? '∞' : event.max_participants}</span>
                                    </div>
                                </div>
                                <div className="flex gap-2 pr-2">
                                    <button onClick={() => openEditModal(event)} className="p-2 bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:text-white rounded-lg transition-colors">
                                        <Edit className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => handleDeleteEvent(event.event_id)} className="p-2 bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--red)] hover:border-[var(--red)] hover:bg-red-500/10 rounded-lg transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {events.length === 0 && (
                            <div className="p-12 border border-[var(--border)] border-dashed rounded-2xl text-center">
                                <p className="text-[var(--text-muted)]">No events created yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Timeline Feed */}
                <div className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-3xl p-6 relative overflow-hidden">
                    <div className="flex items-center gap-2 mb-6">
                        <Bell className="w-5 h-5 text-[var(--gold)]" />
                        <h2 className="text-lg font-display font-bold text-white">Live Activity</h2>
                    </div>
                    
                    <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-[var(--border)]">
                        {/* Mocked Timeline Items for premium feel */}
                        {[
                            { name: 'Arjun', action: 'registered for', event: 'Hackathon', time: '2m ago' },
                            { name: 'Priya', action: 'won 1st place in', event: 'Art Exhibition', time: '1h ago', gold: true },
                            { name: 'Rahul', action: 'cancelled registration for', event: 'Tech Symposium', time: '3h ago' },
                            { name: 'Sneha', action: 'registered for', event: 'Cultural Night', time: '5h ago' }
                        ].map((item, i) => (
                            <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[var(--bg-surface)] bg-[var(--bg-elevated)] shrink-0 z-10">
                                    <img src={`https://picsum.photos/seed/${item.name}/40/40`} className="w-full h-full rounded-full" />
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] ml-4 md:ml-0 md:mr-4">
                                    <div className="flex justify-between mb-1">
                                        <span className={`text-sm font-bold ${item.gold ? 'winner-shimmer' : 'text-white'}`}>{item.name}</span>
                                        <span className="text-xs text-[var(--text-dim)] font-mono">{item.time}</span>
                                    </div>
                                    <p className="text-xs text-[var(--text-muted)]">{item.action} <span className="text-[var(--text-primary)] font-medium">{item.event}</span></p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Event Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-[8px]"
                            onClick={() => setShowModal(false)}
                        ></motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl relative z-10"
                        >
                            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center bg-[var(--bg-elevated)]">
                                <h2 className="text-2xl font-display font-bold text-white">{currentEvent ? 'Edit Event' : 'Create Event'}</h2>
                                <button onClick={() => setShowModal(false)} className="text-[var(--text-muted)] hover:text-white transition-colors">&times;</button>
                            </div>
                            <form onSubmit={handleCreateUpdateEvent} className="p-6 space-y-5">
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Event Name</label>
                                    <input required type="text" value={formData.event_name} onChange={e => setFormData({...formData, event_name: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--accent)] rounded-xl outline-none text-white transition-all" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Category</label>
                                        <input required type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--accent)] rounded-xl outline-none text-white transition-all" placeholder="e.g. Technical" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Date</label>
                                        <input required type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--accent)] rounded-xl outline-none text-[var(--text-muted)] transition-all font-mono" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Description</label>
                                    <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--accent)] rounded-xl outline-none text-white transition-all"></textarea>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Max Capacity (0 = unlimited)</label>
                                    <input required type="number" min="0" value={formData.max_participants} onChange={e => setFormData({...formData, max_participants: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--accent)] rounded-xl outline-none text-white transition-all font-mono" />
                                </div>
                                <div className="pt-4 flex justify-end gap-3">
                                    <button type="button" onClick={() => setShowModal(false)} className="px-6 py-3 text-[var(--text-muted)] font-semibold hover:text-white rounded-xl transition-colors">Cancel</button>
                                    <button type="submit" className="px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-xl hover:bg-indigo-500 transition-colors active:scale-95 shadow-lg shadow-indigo-500/20">Save Event</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Results Modal */}
            <AnimatePresence>
                {showResultModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-[8px]"
                            onClick={() => setShowResultModal(false)}
                        ></motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative z-10"
                        >
                            <div className="p-6 border-b border-[var(--border)] flex justify-between items-center bg-[var(--bg-elevated)]">
                                <h2 className="text-2xl font-display font-bold text-[var(--gold)]">Publish Result</h2>
                                <button onClick={() => setShowResultModal(false)} className="text-[var(--text-muted)] hover:text-white transition-colors">&times;</button>
                            </div>
                            <form onSubmit={handleAddResult} className="p-6 space-y-5">
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Event</label>
                                    <select required value={resultData.event_id} onChange={e => setResultData({...resultData, event_id: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--gold)] rounded-xl outline-none text-white transition-all appearance-none">
                                        <option value="">Select Event</option>
                                        {events.map(ev => <option key={ev.event_id} value={ev.event_id}>{ev.event_name}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Participant User ID</label>
                                    <input required type="number" placeholder="Enter User ID" value={resultData.user_id} onChange={e => setResultData({...resultData, user_id: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--gold)] rounded-xl outline-none text-white transition-all font-mono" />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Position</label>
                                        <input required type="text" placeholder="e.g. 1st" value={resultData.position} onChange={e => setResultData({...resultData, position: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--gold)] rounded-xl outline-none text-white transition-all" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Year</label>
                                        <input required type="number" value={resultData.year} onChange={e => setResultData({...resultData, year: e.target.value})} className="w-full px-4 py-3 bg-[var(--bg-base)] border border-[var(--border)] focus:border-[var(--gold)] rounded-xl outline-none text-white transition-all font-mono" />
                                    </div>
                                </div>
                                <div className="pt-4 flex justify-end gap-3">
                                    <button type="button" onClick={() => setShowResultModal(false)} className="px-6 py-3 text-[var(--text-muted)] font-semibold hover:text-white rounded-xl transition-colors">Cancel</button>
                                    <button type="submit" className="px-6 py-3 bg-[var(--gold)] text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors active:scale-95 shadow-lg shadow-yellow-500/20">Publish Winner</button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// Animated Sparkline Component
const Sparkline = ({ data }) => {
    const max = Math.max(...data);
    return (
        <div className="flex items-end gap-1 h-8 mt-2">
            {data.map((val, i) => (
                <motion.div 
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${(val / max) * 100}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                    className="w-2 bg-[var(--accent)] rounded-t-sm opacity-80"
                ></motion.div>
            ))}
        </div>
    );
};

const StatCard = ({ icon, title, value, trend }) => (
    <div className="bg-[var(--bg-surface)] p-6 rounded-2xl border border-[var(--border)] hover:border-[var(--border-glow)] transition-colors shadow-lg flex justify-between items-start">
        <div>
            <div className="p-3 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-xl inline-flex mb-4">
                {icon}
            </div>
            <p className="text-sm text-[var(--text-muted)] font-semibold uppercase tracking-wider mb-1">{title}</p>
            <Counter value={value} />
        </div>
        <div className="flex flex-col items-end">
            <span className="text-xs font-mono text-[var(--green)]">+12%</span>
            <Sparkline data={trend} />
        </div>
    </div>
);

// Count-up animation component
const Counter = ({ value }) => {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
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

    return <p className="text-4xl font-mono font-bold text-white">{count}</p>;
};

export default AdminDashboard;
