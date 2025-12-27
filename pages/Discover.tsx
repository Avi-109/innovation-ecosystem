
import React, { useState } from 'react';
import { Search, Filter, MessageCircle, UserPlus, Heart } from 'lucide-react';
import { MOCK_USERS } from '../constants';
import { Role, User } from '../types';
import { ChatModal } from '../components/ChatModal';

interface DiscoverProps {
  currentUser: User | null;
  onNavigate: (page: string) => void;
}

export const Discover: React.FC<DiscoverProps> = ({ currentUser, onNavigate }) => {
  const [filter, setFilter] = useState<Role | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeChatUser, setActiveChatUser] = useState<User | null>(null);

  const filteredUsers = MOCK_USERS.filter(u => {
    const isNotMe = !currentUser || u.id !== currentUser.id;
    const matchesFilter = filter === 'All' || u.role === filter;
    const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          u.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    return isNotMe && matchesFilter && matchesSearch;
  });

  const roles: (Role | 'All')[] = ['All', 'Developer', 'Designer', 'AI Engineer', 'Founder', 'Marketer'];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h2 className="text-4xl font-black mb-4 dark:text-white">Discover Talent</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md">Find the missing piece for your next big project. Connect with experts across all fields.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by skill or name..."
              className="pl-12 pr-6 py-4 glass dark:text-white rounded-2xl w-full sm:w-64 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-hide">
            {roles.map(r => (
              <button
                key={r}
                onClick={() => setFilter(r)}
                className={`px-6 py-4 rounded-2xl font-bold whitespace-nowrap transition-all ${
                  filter === r 
                    ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/20' 
                    : 'glass dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredUsers.map(user => (
          <div key={user.id} className="group glass p-6 rounded-[2.5rem] hover:scale-[1.02] hover:shadow-2xl transition-all duration-300 border border-white/20 flex flex-col">
            <div className="relative mb-6">
              <div className="w-full aspect-square rounded-[2rem] overflow-hidden">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button className="p-3 bg-white/80 dark:bg-black/50 backdrop-blur-md rounded-2xl text-slate-600 dark:text-white hover:text-red-500 transition-colors shadow-lg">
                  <Heart size={20} />
                </button>
              </div>
              <div className="absolute -bottom-4 left-6 px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl shadow-lg">
                {user.role}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-1 dark:text-white">{user.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 line-clamp-2">{user.bio}</p>
            
            <div className="flex flex-wrap gap-2 mb-6 flex-grow">
              {user.skills.map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-100 dark:bg-slate-800 dark:text-slate-300 text-[10px] font-bold uppercase tracking-wider rounded-lg">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setActiveChatUser(user)}
                className="flex-1 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
              >
                <MessageCircle size={16} />
                Chat
              </button>
              <button className="w-12 h-12 glass dark:text-white rounded-2xl flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/10 transition-all">
                <UserPlus size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeChatUser && (
        <ChatModal 
          recipient={activeChatUser} 
          onClose={() => setActiveChatUser(null)} 
        />
      )}
    </div>
  );
};
