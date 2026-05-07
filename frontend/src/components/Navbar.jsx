import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Calendar, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center gap-2">
                        <div className="bg-primary-500 p-2 rounded-xl">
                            <Calendar className="h-6 w-6 text-white" />
                        </div>
                        <Link to="/" className="font-bold text-xl text-gray-900 tracking-tight">EventFlow</Link>
                    </div>
                    
                    <div className="flex items-center gap-6">
                        {user ? (
                            <>
                                <span className="text-sm font-medium text-gray-600 flex items-center gap-2">
                                    <User className="w-4 h-4" />
                                    {user.name} ({user.role})
                                </span>
                                <button 
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100"
                                >
                                    <LogOut className="w-4 h-4" /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Login</Link>
                                <Link to="/register" className="text-sm font-medium bg-primary-500 text-white px-5 py-2 rounded-lg hover:bg-primary-600 transition-colors shadow-sm shadow-primary-500/30">Register</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
