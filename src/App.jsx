import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/common/Navbar';
import Home from './pages/Home';
import Players from './pages/Players';
import NewMatch from './pages/NewMatch';
import LiveMatch from './pages/LiveMatch';
import MatchHistory from './pages/MatchHistory';
import MatchDetails from './pages/MatchDetails';
import PlayerProfile from './pages/PlayerProfile';
import Rankings from './pages/Rankings';
import AuthModal from './components/auth/AuthModal';

export default function App() {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Router>
                    <div className="min-h-screen bg-surface-50 dark:bg-surface-950 text-surface-900 dark:text-white transition-colors duration-300">
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/players" element={<Players />} />
                            <Route path="/player/:id" element={<PlayerProfile />} />
                            <Route path="/new-match" element={<NewMatch />} />
                            <Route path="/match/:id" element={<LiveMatch />} />
                            <Route path="/history" element={<MatchHistory />} />
                            <Route path="/match-details/:id" element={<MatchDetails />} />
                            <Route path="/rankings" element={<Rankings />} />
                        </Routes>
                        <AuthModal />
                    </div>
                </Router>
            </AuthProvider>
        </ThemeProvider>
    );
}
