import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Search, MapPin, Users, CalendarDays, Filter } from 'lucide-react';

import culturalImg from '../assets/cultural_night.png';
import techImg from '../assets/hackathon.png';
import sportsImg from '../assets/sports.png';
import symposiumImg from '../assets/tech_symposium.png';
import artImg from '../assets/art.png';

const BrowseEvents = () => {
    const [events, setEvents] = useState([]);
    const [filter, setFilter] = useState('All');
    const [loading, setLoading] = useState(true);

    const getEventImage = (id, category) => {
        const mapping = {
            1: symposiumImg,
            2: culturalImg,
            3: techImg,
            4: sportsImg,
            5: artImg
        };
        return mapping[id] || `https://picsum.photos/seed/event${id}/600/400`;
    };

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const res = await api.get('/events');
                setEvents(res.data);
            } catch (error) {
                console.error("Failed to fetch events", error);
            } finally {
                setTimeout(() => setLoading(false), 600);
            }
        };
        fetchEvents();
    }, []);

    const categories = ['All', ...new Set(events.map(e => e.category))];
    
    const filteredEvents = filter === 'All' 
        ? events 
        : events.filter(e => e.category === filter);

    const handleRegister = async (eventId) => {
        try {
            await api.post('/registrations', { event_id: eventId });
            alert("Registered successfully!");
        } catch (error) {
            alert(error.response?.data?.message || "Registration failed");
        }
    };

    if (loading) {
        return (
            <div className="max-w-7xl mx-auto px-6 py-10 space-y-8 animate-pulse">
                <div className="h-12 bg-[var(--bg-surface)] rounded-xl w-64 border border-[var(--border)]"></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[1,2,3,4,5,6].map(i => <div key={i} className="h-80 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>)}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 fade-up">
                <div>
                    <h1 className="text-3xl font-display font-bold text-white mb-2">Discover Events</h1>
                    <p className="text-[var(--text-muted)] font-body">Find your next opportunity to learn and connect.</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 text-[var(--text-muted)] bg-[var(--bg-surface)] px-3 py-2 rounded-lg border border-[var(--border)]">
                        <Filter className="w-4 h-4" /> Filter:
                    </div>
                    {categories.map(cat => (
                        <button 
                            key={cat} 
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-full text-sm font-semibold transition-all border ${
                                filter === cat 
                                ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-lg shadow-indigo-500/20' 
                                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border)] hover:text-white hover:border-[var(--text-dim)]'
                            }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 fade-up" style={{ animationDelay: '0.1s' }}>
                {filteredEvents.map((event, idx) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        key={event.event_id} 
                        className="break-inside-avoid bg-[var(--bg-surface)] border border-[var(--border)] hover:border-[var(--border-glow)] rounded-2xl overflow-hidden group shadow-lg transition-colors"
                    >
                        <div className="relative overflow-hidden aspect-video">
                            <img 
                                src={getEventImage(event.event_id, event.category)} 
                                alt={event.event_name} 
                                className="w-full h-full object-cover filter brightness-[0.8] group-hover:scale-105 transition-transform duration-700" 
                            />
                            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-bold text-white uppercase tracking-wider">
                                {event.category}
                            </div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-display font-bold text-white mb-2 leading-tight group-hover:text-[var(--accent)] transition-colors">{event.event_name}</h3>
                            <p className="text-sm text-[var(--text-muted)] mb-6 line-clamp-2">{event.description}</p>
                            
                            <div className="space-y-2 mb-6">
                                <div className="flex items-center gap-3 text-sm text-[var(--text-dim)]">
                                    <CalendarDays className="w-4 h-4 text-[var(--accent)]" />
                                    <span className="font-mono">{new Date(event.date).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm text-[var(--text-dim)]">
                                    <Users className="w-4 h-4 text-[var(--accent)]" />
                                    <span className="font-mono">Cap: {event.max_participants === 0 ? 'Unlimited' : event.max_participants}</span>
                                </div>
                            </div>

                            <button 
                                onClick={() => handleRegister(event.event_id)}
                                className="w-full py-3 bg-[var(--bg-elevated)] hover:bg-[var(--accent)] text-white font-semibold rounded-xl transition-colors border border-[var(--border)] hover:border-[var(--accent)] active:scale-95"
                            >
                                Register Now
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            {filteredEvents.length === 0 && (
                <div className="p-16 border border-[var(--border)] border-dashed rounded-3xl text-center">
                    <Search className="w-12 h-12 text-[var(--text-dim)] mx-auto mb-4" />
                    <h3 className="text-xl font-display font-bold text-white mb-2">No events found</h3>
                    <p className="text-[var(--text-muted)]">Check back later or try a different filter.</p>
                </div>
            )}
        </div>
    );
};

export default BrowseEvents;
