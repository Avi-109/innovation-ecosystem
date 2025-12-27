
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Discover } from './pages/Discover';
import { Teams } from './pages/Teams';
import { Community } from './pages/Community';
import { Profile } from './pages/Profile';
import { MOCK_USERS } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const currentUser = isLoggedIn ? MOCK_USERS[0] : null;

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            onFindTeam={() => setCurrentPage('teams')} 
            onJoinCommunity={() => setCurrentPage('community')} 
          />
        );
      case 'discover':
        return <Discover currentUser={currentUser} onNavigate={setCurrentPage} />;
      case 'teams':
        return <Teams currentUser={currentUser} />;
      case 'community':
        return <Community currentUser={currentUser} />;
      case 'profile':
        return isLoggedIn ? <Profile /> : <Home onFindTeam={() => setCurrentPage('teams')} onJoinCommunity={() => setCurrentPage('community')} />;
      default:
        return (
          <Home 
            onFindTeam={() => setCurrentPage('teams')} 
            onJoinCommunity={() => setCurrentPage('community')} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-purple-500/30 bg-slate-950 text-slate-100">
      {/* Dynamic Background Gradient Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 blur-[150px] rounded-full -z-10 animate-pulse"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[150px] rounded-full -z-10 animate-pulse duration-[5s]"></div>
      
      <Navbar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isLoggedIn={isLoggedIn}
        onLogin={handleLogin}
        onLogout={handleLogout}
        user={currentUser}
      />
      
      <main className="transition-all duration-500 animate-in fade-in zoom-in-95">
        {renderPage()}
      </main>

      <footer className="relative z-10 py-12 px-6 border-t border-white/5 mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 gradient-pastel rounded-lg shadow-lg"></div>
            <span className="font-bold text-xl text-white">Innovative Minds</span>
          </div>
          <p className="text-sm">© 2024 Innovative Minds. Designed for the builders of tomorrow.</p>
          <div className="flex gap-8 text-sm font-semibold">
            <a href="#" className="hover:text-purple-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-purple-400 transition-colors">Github</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
