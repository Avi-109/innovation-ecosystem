
import React, { useState } from 'react';
import { Menu, X, Rocket, Compass, Users, MessageSquare, User as UserIcon, LogOut } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  user: User | null;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage, isLoggedIn, onLogin, onLogout, user }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Rocket },
    { id: 'discover', label: 'Discover', icon: Compass },
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'community', label: 'Community', icon: MessageSquare },
    ...(isLoggedIn ? [{ id: 'profile', label: 'Profile', icon: UserIcon }] : []),
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass rounded-3xl px-6 py-3 shadow-xl border border-white/5">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 gradient-pastel rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
            <Rocket size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight text-white">Innovative Minds</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                currentPage === item.id 
                  ? 'bg-purple-500/20 text-purple-400 font-semibold' 
                  : 'hover:bg-white/5 text-slate-300'
              }`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => onNavigate('profile')}
                className="flex items-center gap-2 hover:bg-white/5 p-1 pr-4 rounded-full transition-all"
              >
                <img src={user?.avatar} className="w-8 h-8 rounded-full border border-white/20" alt="me" />
                <span className="text-sm font-bold text-white hidden lg:block">{user?.name}</span>
              </button>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-400 transition-colors"
                title="Log Out"
              >
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button 
              onClick={onLogin}
              className="hidden sm:block px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-purple-500/30"
            >
              Sign In
            </button>
          )}
          <button className="md:hidden text-slate-300" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-4 glass rounded-3xl p-6 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                  currentPage === item.id 
                    ? 'bg-purple-500/20 text-purple-400' 
                    : 'text-slate-300'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium text-lg">{item.label}</span>
              </button>
            ))}
            {!isLoggedIn && (
              <button onClick={onLogin} className="mt-2 w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-xl">
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
