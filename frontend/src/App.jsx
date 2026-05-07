import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext, AuthProvider } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login'; // This is now the Landing Page
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import BrowseEvents from './pages/BrowseEvents';
import Achievements from './pages/Achievements';
import Profile from './pages/Profile';

const ProtectedRoute = ({ children, allowedRole }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;

    if (!user) return <Navigate to="/login" />;
    
    if (allowedRole && user.role !== allowedRole) {
        return <Navigate to="/" />;
    }

    return children;
};

const HomeRouter = () => {
    const { user, loading } = useContext(AuthContext);
    
    if (loading) return <div className="min-h-screen flex items-center justify-center text-white">Loading...</div>;
    
    if (!user) return <Navigate to="/login" />;
    
    return user.role === 'admin' ? <AdminDashboard /> : <Dashboard />;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="min-h-screen bg-[var(--bg-base)] flex text-[var(--text-primary)] font-body">
                    <Sidebar />
                    <main className="flex-1 overflow-y-auto h-screen relative">
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/" element={<HomeRouter />} />
                            <Route path="/browse" element={<ProtectedRoute><BrowseEvents /></ProtectedRoute>} />
                            <Route path="/achievements" element={<ProtectedRoute><Achievements /></ProtectedRoute>} />
                            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                        </Routes>
                    </main>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
