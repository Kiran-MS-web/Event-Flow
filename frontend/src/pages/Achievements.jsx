import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Award } from 'lucide-react';

const Achievements = () => {
    const { user } = useContext(AuthContext);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const res = await api.get('/results/my');
                setResults(res.data);
            } catch (error) {
                console.error("Failed to fetch results", error);
            } finally {
                setTimeout(() => setLoading(false), 600);
            }
        };
        fetchResults();
    }, []);

    // For the UI demonstration of a "Leaderboard / Podium" as requested, we'll build a static podium 
    // of top campus performers, and then list the user's personal trophy room below it.
    const topPerformers = [
        { name: 'Priya S.', rank: 2, xp: 4200, color: 'bg-zinc-300', height: 'h-40' },
        { name: 'Alex M.', rank: 1, xp: 5100, color: 'bg-[var(--gold)]', height: 'h-48' },
        { name: 'Rahul K.', rank: 3, xp: 3800, color: 'bg-amber-700', height: 'h-32' }
    ];

    if (loading) {
        return (
            <div className="max-w-6xl mx-auto px-6 py-10 space-y-12 animate-pulse">
                <div className="h-64 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border)]"></div>
                <div className="h-48 bg-[var(--bg-surface)] rounded-2xl border border-[var(--border)]"></div>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-16">
            
            {/* Podium Section */}
            <div className="space-y-8 fade-up">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl md:text-4xl font-display font-bold text-white">Campus Leaderboard</h1>
                    <p className="text-[var(--text-muted)] font-body">The top performers this semester.</p>
                </div>

                <div className="flex justify-center items-end gap-2 md:gap-6 pt-12 pb-4">
                    {topPerformers.map((performer, idx) => (
                        <motion.div 
                            key={performer.rank}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.2, type: 'spring' }}
                            className="flex flex-col items-center group relative"
                        >
                            <div className="absolute -top-16 opacity-0 group-hover:opacity-100 transition-opacity bg-[var(--bg-elevated)] border border-[var(--border)] px-3 py-1.5 rounded-lg text-xs font-mono text-white whitespace-nowrap z-20">
                                {performer.xp} XP
                            </div>
                            <div className="mb-4 relative z-10">
                                <img 
                                    src={`https://picsum.photos/seed/${performer.name}/80/80`} 
                                    className={`w-16 h-16 md:w-20 md:h-20 rounded-full border-4 border-[var(--bg-base)] object-cover shadow-2xl ${performer.rank === 1 ? 'ring-4 ring-[var(--gold)]/30' : ''}`}
                                />
                                {performer.rank === 1 && (
                                    <div className="absolute -top-4 -right-2 text-[var(--gold)] drop-shadow-[0_0_8px_rgba(240,192,64,0.8)] animate-bounce">
                                        <Trophy className="w-8 h-8 fill-current" />
                                    </div>
                                )}
                            </div>
                            <div className={`w-24 md:w-32 ${performer.height} ${performer.color} rounded-t-xl relative overflow-hidden flex flex-col items-center justify-start pt-4 shadow-lg border-x border-t border-white/10`}>
                                <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
                                <span className="text-2xl md:text-4xl font-display font-bold text-black/80 drop-shadow-sm relative z-10">{performer.rank}</span>
                                <span className="text-xs md:text-sm font-bold text-black/60 uppercase tracking-widest mt-1 relative z-10">{performer.name}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Trophy Room (Personal Achievements) */}
            <div className="space-y-6 fade-up" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-center gap-3 border-b border-[var(--border)] pb-4">
                    <Award className="w-5 h-5 text-[var(--gold)]" />
                    <h2 className="text-2xl font-display font-bold text-white">Your Trophy Room</h2>
                </div>

                {results.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {results.map((result, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 + (idx * 0.1) }}
                                key={result.result_id} 
                                className="bg-[var(--bg-surface)] border border-[var(--border)] rounded-2xl p-6 relative overflow-hidden group hover:border-[var(--gold)] transition-colors shadow-lg"
                            >
                                <div className="absolute -right-6 -top-6 text-[var(--gold)] opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
                                    <Trophy className="w-32 h-32" />
                                </div>
                                <div className="relative z-10">
                                    <div className="w-12 h-12 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center justify-center mb-4 text-[var(--gold)]">
                                        <Medal className="w-6 h-6" />
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-white mb-1">{result.event_name}</h3>
                                    <p className="text-[var(--gold)] font-mono font-bold mb-4">{result.position}</p>
                                    <div className="flex items-center gap-2 text-sm text-[var(--text-dim)] font-mono bg-[var(--bg-base)] px-3 py-1.5 rounded-lg inline-flex border border-[var(--border)]">
                                        <Star className="w-4 h-4 text-[var(--accent)]" /> Class of {result.year}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="card p-12 text-center rounded-2xl border border-[var(--border)] border-dashed">
                        <div className="w-16 h-16 bg-[var(--bg-elevated)] rounded-full flex items-center justify-center mx-auto mb-4 border border-[var(--border)]">
                            <Trophy className="w-8 h-8 text-[var(--text-dim)]" />
                        </div>
                        <p className="text-[var(--text-muted)] font-medium text-lg">No trophies yet.</p>
                        <p className="text-sm text-[var(--text-dim)] mt-2">Participate in events and secure a winning position to earn trophies.</p>
                    </div>
                )}
            </div>

        </div>
    );
};

export default Achievements;
