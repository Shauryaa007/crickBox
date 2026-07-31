import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
    const { user, openAuthModal, signOut } = useAuth();
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();

    const navItems = [
        { path: '/', label: '🏠', title: 'Home' },
        { path: '/players', label: '👥', title: 'Players' },
        { path: '/rankings', label: '🏆', title: 'Rankings' },
        { path: '/history', label: '📊', title: 'History' },
    ];

    return (
        <>
            {/* Top bar */}
            <header className="fixed top-0 left-0 right-0 z-40 glass safe-top">
                <div className="flex items-center justify-between px-4 py-3 max-w-lg mx-auto">
                    <Link to="/" className="flex items-center gap-2">
                        <span className="text-2xl">🏏</span>
                        <span className="font-bold text-lg text-surface-900 dark:text-white">CricScorer</span>
                    </Link>
                    <div className="flex items-center gap-3">
                        {/* Theme Toggle Button */}
                        <button
                            onClick={toggleTheme}
                            className="relative w-9 h-9 flex items-center justify-center rounded-xl
                                       bg-surface-200 dark:bg-surface-700 hover:bg-surface-300 dark:hover:bg-surface-600
                                       border border-surface-300 dark:border-surface-600
                                       transition-all duration-300 active:scale-90 group"
                            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            aria-label="Toggle theme"
                        >
                            <span
                                className={`absolute transition-all duration-500 text-lg
                                    ${isDark
                                        ? 'opacity-100 rotate-0 scale-100'
                                        : 'opacity-0 rotate-90 scale-50'
                                    }`}
                            >
                                🌙
                            </span>
                            <span
                                className={`absolute transition-all duration-500 text-lg
                                    ${isDark
                                        ? 'opacity-0 -rotate-90 scale-50'
                                        : 'opacity-100 rotate-0 scale-100'
                                    }`}
                            >
                                ☀️
                            </span>
                        </button>

                        {user ? (
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2">
                                    <img
                                        src={user.photoURL || '/cricket.svg'}
                                        alt={user.displayName || 'User'}
                                        className="w-8 h-8 rounded-full border-2 border-primary-500"
                                    />
                                    <div className="flex flex-col">
                                        <span className="text-sm font-bold text-surface-900 dark:text-white line-clamp-1 max-w-[100px] sm:max-w-[150px]">
                                            {user.displayName || 'Player'}
                                        </span>
                                        <button
                                            onClick={signOut}
                                            className="text-[10px] text-surface-400 hover:text-red-400 transition-colors text-left font-medium"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <button
                                onClick={openAuthModal}
                                className="btn-primary text-sm px-4 py-2"
                            >
                                Sign In
                            </button>
                        )}
                    </div>
                </div>
            </header>

            {/* Bottom navigation */}
            <nav className="fixed bottom-0 left-0 right-0 z-40 glass safe-bottom">
                <div className="flex items-center justify-around px-4 py-2 max-w-lg mx-auto">
                    {navItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-all
                ${location.pathname === item.path
                                    ? 'text-primary-400 bg-primary-500/10'
                                    : 'text-surface-400 hover:text-surface-900 dark:hover:text-white'}`}
                        >
                            <span className="text-xl">{item.label}</span>
                            <span className="text-[10px] font-medium">{item.title}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </>
    );
}
