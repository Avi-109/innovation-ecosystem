
import React, { useState, useMemo } from 'react';
import { Users, Plus, Target, Lightbulb, Sparkles, Loader2, X, Image as ImageIcon, Check, Search, Filter } from 'lucide-react';
import { MOCK_TEAMS, MOCK_USERS } from '../constants';
import { getTeamRecommendations } from '../services/geminiService';
import { Team, Role, User } from '../types';

interface TeamsProps {
  currentUser: User | null;
}

export const Teams: React.FC<TeamsProps> = ({ currentUser }) => {
  const [idea, setIdea] = useState('');
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState<Team[]>(MOCK_TEAMS);
  const [joinedTeams, setJoinedTeams] = useState<Set<string>>(new Set());
  
  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTeam, setNewTeam] = useState({
    title: '',
    description: '',
    neededRoles: [] as Role[],
    image: `https://picsum.photos/seed/${Math.random()}/400/250`
  });

  const availableRoles: Role[] = ['Developer', 'Designer', 'AI Engineer', 'Founder', 'Marketer', 'Researcher'];
  
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    tags.add('All');
    MOCK_TEAMS.forEach(team => team.tags.forEach(tag => tags.add(tag)));
    return Array.from(tags);
  }, []);

  const filteredTeams = useMemo(() => {
    return teams.filter(team => {
      const matchesSearch = team.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            team.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTag = selectedTag === 'All' || team.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [teams, searchTerm, selectedTag]);

  const handleAiMatch = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    const recs = await getTeamRecommendations(idea);
    setRecommendations(recs);
    // Slight delay for UX
    setTimeout(() => setLoading(false), 500);
  };

  const handlePostTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return alert('Please sign in to post a team!');
    if (!newTeam.title || !newTeam.description) return;

    const teamToPost: Team = {
      id: `t-${Date.now()}`,
      title: newTeam.title,
      description: newTeam.description,
      tags: newTeam.neededRoles,
      members: [currentUser],
      neededRoles: newTeam.neededRoles,
      image: newTeam.image
    };

    setTeams([teamToPost, ...teams]);
    setIsModalOpen(false);
    setNewTeam({ title: '', description: '', neededRoles: [], image: `https://picsum.photos/seed/${Math.random()}/400/250` });
  };

  const handleJoinTeam = (teamId: string) => {
    if (!currentUser) return alert('Please sign in to join a team!');
    const newJoined = new Set(joinedTeams);
    newJoined.add(teamId);
    setJoinedTeams(newJoined);
    
    // UI feedback only for now
    setTimeout(() => {
      alert("Application sent! The team lead will review your profile.");
    }, 500);
  };

  const toggleRole = (role: Role) => {
    setNewTeam(prev => ({
      ...prev,
      neededRoles: prev.neededRoles.includes(role)
        ? prev.neededRoles.filter(r => r !== role)
        : [...prev.neededRoles, role]
    }));
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      {/* AI Suggestion Box */}
      <div className="mb-16 relative overflow-hidden rounded-[3rem] gradient-pastel p-[2px]">
        <div className="bg-slate-900 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-900/30 text-purple-300 text-xs font-bold rounded-full mb-6">
              <Sparkles size={14} />
              <span>AI POWERED MATCHMAKING</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-6 text-white leading-tight">Got a Vision? <br /> We'll Build the Team.</h2>
            <p className="text-slate-400 mb-8 text-lg">Describe your project idea, and our AI will suggest the dream team roles and skills you need.</p>
            
            <div className="relative group">
              <textarea 
                className="w-full h-32 glass p-6 rounded-3xl text-white focus:ring-2 focus:ring-purple-500 outline-none transition-all resize-none text-lg"
                placeholder="Ex: A mobile app that uses AI to help students track their study habits and compete with friends..."
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
              />
              <button 
                onClick={handleAiMatch}
                disabled={loading}
                className="absolute bottom-4 right-4 px-8 py-3 bg-white text-slate-900 rounded-2xl font-bold flex items-center gap-2 hover:scale-105 transition-all shadow-xl disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Target size={20} />}
                Match Me
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/3 flex flex-col gap-4">
            {recommendations.length > 0 ? (
              recommendations.map((rec, i) => (
                <div key={i} className="glass p-5 rounded-3xl animate-in slide-in-from-right-4 duration-500" style={{ animationDelay: `${i * 150}ms` }}>
                  <h4 className="font-bold text-purple-400 mb-1">{rec.role}</h4>
                  <p className="text-xs text-slate-400 mb-3 leading-relaxed">{rec.reason}</p>
                  <div className="flex flex-wrap gap-1">
                    {rec.skills.map((s: string) => (
                      <span key={s} className="px-2 py-0.5 bg-slate-800 text-[9px] rounded-lg font-bold text-slate-400 uppercase">{s}</span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-800 rounded-3xl">
                <Lightbulb size={40} className="mb-4 opacity-20" />
                <p className="text-sm font-medium">Your dream team suggestions will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h3 className="text-3xl font-black text-white flex items-center gap-3">
            Active Projects
            <span className="text-sm font-normal text-slate-400 bg-slate-800 px-3 py-1 rounded-full">{filteredTeams.length}</span>
          </h3>
          <p className="text-slate-500 mt-2">Find a squad and start building today.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Search projects..."
              className="pl-12 pr-6 py-3 glass text-white rounded-2xl w-full sm:w-64 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-2xl font-bold shadow-lg hover:shadow-purple-500/20 transition-all hover:scale-[1.02]"
          >
            <Plus size={20} />
            Post a Team
          </button>
        </div>
      </div>

      {/* Tags Filter */}
      <div className="flex gap-2 overflow-x-auto pb-6 mb-4 scrollbar-hide">
        {allTags.map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-5 py-2 rounded-xl font-bold text-xs whitespace-nowrap transition-all border ${
              selectedTag === tag 
                ? 'bg-purple-600 border-purple-600 text-white shadow-lg' 
                : 'glass text-slate-400 border-white/5 hover:border-white/10'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {filteredTeams.map(team => {
          const isOwner = currentUser && team.members.some(m => m.id === currentUser.id);
          const hasApplied = joinedTeams.has(team.id);

          return (
            <div key={team.id} className="glass rounded-[3rem] p-8 hover:shadow-2xl transition-all group flex flex-col md:flex-row gap-8 border border-white/5 animate-in fade-in zoom-in-95">
              <div className="w-full md:w-2/5 h-56 rounded-[2rem] overflow-hidden flex-shrink-0 relative">
                <img src={team.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={team.title} />
                <div className="absolute top-4 left-4 flex flex-wrap gap-1">
                   {team.tags.slice(0, 2).map(tag => (
                     <span key={tag} className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-[9px] font-bold rounded-lg uppercase">
                       {tag}
                     </span>
                   ))}
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <h4 className="text-2xl font-black mb-2 text-white group-hover:text-purple-400 transition-colors">{team.title}</h4>
                <p className="text-slate-400 text-sm mb-4 flex-grow line-clamp-3 leading-relaxed">{team.description}</p>
                
                <div className="mb-6 bg-white/5 p-4 rounded-2xl border border-white/5">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-3 flex items-center gap-2">
                    <Users size={12} /> Recruitment
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {team.neededRoles.map(role => (
                      <span key={role} className="px-3 py-1 bg-red-500/10 text-red-400 text-[10px] font-bold rounded-lg uppercase border border-red-500/10">
                        {role}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="flex -space-x-3">
                    {team.members.map(m => (
                      <img key={m.id} src={m.avatar} className="w-10 h-10 rounded-full border-4 border-slate-900 object-cover ring-2 ring-white/5" title={m.name} alt={m.name} />
                    ))}
                    <div className="w-10 h-10 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-[10px] font-bold text-slate-500">
                      +{Math.floor(Math.random() * 5)}
                    </div>
                  </div>
                  {isOwner ? (
                    <span className="px-6 py-3 bg-purple-600/20 text-purple-400 rounded-2xl font-bold text-xs uppercase tracking-widest">
                      My Project
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleJoinTeam(team.id)}
                      disabled={hasApplied}
                      className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all flex items-center gap-2 shadow-lg ${
                        hasApplied 
                        ? 'bg-green-600/20 text-green-400 cursor-default border border-green-500/20' 
                        : 'bg-white text-slate-900 hover:bg-slate-200 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {hasApplied ? <><Check size={16} /> Applied</> : 'Apply to Join'}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTeams.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center text-center opacity-50">
          <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
            <Search size={32} className="text-slate-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">No projects found</h3>
          <p className="text-slate-500">Try adjusting your filters or search term.</p>
        </div>
      )}

      {/* Post a Team Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="glass w-full max-w-2xl rounded-[3rem] p-8 md:p-12 relative border border-white/10 shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-8 right-8 p-2 hover:bg-white/5 rounded-full text-slate-400 hover:text-white transition-all"
            >
              <X size={24} />
            </button>
            
            <h2 className="text-3xl font-black text-white mb-2">Post a New Project</h2>
            <p className="text-slate-400 mb-8">Ready to ship? Tell the community what you're building.</p>

            <form onSubmit={handlePostTeam} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-2 ml-2">Project Title</label>
                  <input 
                    type="text" 
                    required
                    className="w-full glass p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="e.g. Nexus Spatial computing"
                    value={newTeam.title}
                    onChange={e => setNewTeam({...newTeam, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-slate-500 mb-2 ml-2">Project Image (URL)</label>
                  <input 
                    type="text" 
                    className="w-full glass p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="https://..."
                    value={newTeam.image}
                    onChange={e => setNewTeam({...newTeam, image: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-2 ml-2">Description</label>
                <textarea 
                  required
                  className="w-full h-32 glass p-4 rounded-2xl text-white outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  placeholder="Tell potential teammates about your vision, tech stack, and goals..."
                  value={newTeam.description}
                  onChange={e => setNewTeam({...newTeam, description: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-slate-500 mb-2 ml-2">Roles Needed</label>
                <div className="flex flex-wrap gap-2">
                  {availableRoles.map(role => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => toggleRole(role)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                        newTeam.neededRoles.includes(role)
                        ? 'bg-purple-600 border-purple-600 text-white shadow-lg'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full py-5 bg-purple-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-purple-500/20 hover:scale-[1.02] transition-all"
                >
                  Publish Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
