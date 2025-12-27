
import React, { useState } from 'react';
import { Settings, Edit3, Github, Twitter, Linkedin, ExternalLink, Award, Code, Palette, X, Save, Plus } from 'lucide-react';
import { MOCK_USERS } from '../constants';

export const Profile: React.FC = () => {
  const user = MOCK_USERS[0]; // Self

  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(user.bio);
  const [skills, setSkills] = useState(user.skills);
  const [newSkill, setNewSkill] = useState('');

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Card */}
        <div className="flex flex-col gap-8">
          <div className="glass rounded-[3rem] p-10 flex flex-col items-center text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-32 gradient-pastel opacity-30"></div>
            <div className="relative mb-6">
              <img src={user.avatar} className="w-32 h-32 rounded-[2.5rem] border-8 border-white dark:border-slate-900 shadow-2xl relative z-10" alt={user.name} />
              <button className="absolute bottom-0 right-0 p-3 bg-purple-600 text-white rounded-2xl shadow-xl z-20 hover:scale-110 transition-transform">
                <Edit3 size={16} />
              </button>
            </div>
            
            <h2 className="text-3xl font-black mb-1 dark:text-white">{user.name}</h2>
            <p className="text-purple-600 dark:text-purple-400 font-bold uppercase tracking-widest text-xs mb-6">{user.role}</p>
            
            {isEditing ? (
              <div className="w-full px-4 mb-8">
                <label className="block text-[10px] uppercase font-bold text-slate-400 text-left mb-2">Edit Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full glass p-4 rounded-2xl dark:text-slate-200 outline-none focus:ring-2 focus:ring-purple-500 min-h-[120px] resize-none text-sm leading-relaxed"
                  placeholder="Tell us about yourself..."
                />
              </div>
            ) : (
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed px-4">
                {bio}
              </p>
            )}

            <div className="grid grid-cols-2 w-full gap-4 mb-8">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                <p className="text-2xl font-black dark:text-white">{user.projectsCount}</p>
                <p className="text-[10px] uppercase font-bold text-slate-400">Projects</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl">
                <p className="text-2xl font-black dark:text-white">{user.connections}</p>
                <p className="text-[10px] uppercase font-bold text-slate-400">Connections</p>
              </div>
            </div>

            <div className="flex gap-4 w-full">
              <button 
                onClick={toggleEdit}
                className={`flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isEditing 
                  ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/30' 
                  : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-lg'
                }`}
              >
                {isEditing ? (
                  <>
                    <Save size={18} /> Save Profile
                  </>
                ) : (
                  <>
                    <Edit3 size={18} /> Edit Profile
                  </>
                )}
              </button>
              <button className="w-14 h-14 glass rounded-2xl flex items-center justify-center dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-all">
                <Settings size={20} />
              </button>
            </div>
          </div>

          <div className="glass rounded-[2.5rem] p-8">
            <h3 className="text-xl font-bold mb-6 dark:text-white">Socials</h3>
            <div className="space-y-4">
              {[
                { icon: <Github size={20} />, label: "GitHub", handle: "@aria_dev" },
                { icon: <Twitter size={20} />, label: "Twitter", handle: "@aria_spatial" },
                { icon: <Linkedin size={20} />, label: "LinkedIn", handle: "Aria Chen" },
              ].map((social, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-all">
                  <div className="flex items-center gap-4">
                    <div className="text-slate-400">{social.icon}</div>
                    <div>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">{social.label}</p>
                      <p className="font-bold text-sm dark:text-slate-200">{social.handle}</p>
                    </div>
                  </div>
                  <ExternalLink size={16} className="text-slate-300 group-hover:text-purple-500 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="lg:col-span-2 space-y-12">
          {/* Skills & Expertise */}
          <div className="glass rounded-[3rem] p-10">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-black dark:text-white flex items-center gap-3">
                <Award className="text-amber-500" />
                Expertise
              </h3>
              {isEditing && (
                <span className="text-[10px] font-bold uppercase text-purple-600 dark:text-purple-400">Editing Mode</span>
              )}
            </div>
            
            <div className="flex flex-wrap gap-4">
              {skills.map((skill, i) => (
                <div key={skill} className="flex items-center gap-3 px-6 py-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 relative group/skill">
                  <div className={`p-2 rounded-xl ${i % 2 === 0 ? 'bg-blue-100 text-blue-600' : 'bg-purple-100 text-purple-600'}`}>
                    {i % 2 === 0 ? <Code size={16} /> : <Palette size={16} />}
                  </div>
                  <span className="font-bold text-slate-700 dark:text-slate-200">{skill}</span>
                  {isEditing && (
                    <button 
                      onClick={() => removeSkill(skill)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/skill:opacity-100 transition-opacity shadow-lg"
                    >
                      <X size={12} strokeWidth={3} />
                    </button>
                  )}
                </div>
              ))}
              
              {isEditing ? (
                <form onSubmit={handleAddSkill} className="flex gap-2 w-full md:w-auto mt-2 md:mt-0">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="New skill..."
                    className="flex-1 md:w-48 px-6 py-4 glass dark:text-white rounded-2xl outline-none focus:ring-2 focus:ring-purple-500 font-bold"
                  />
                  <button 
                    type="submit"
                    className="px-6 py-4 bg-purple-600 text-white rounded-2xl font-bold flex items-center gap-2 shadow-lg shadow-purple-500/20 hover:scale-105 transition-all"
                  >
                    <Plus size={20} />
                  </button>
                </form>
              ) : (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-4 border-2 border-dashed border-slate-200 dark:border-slate-700 text-slate-400 hover:text-purple-500 hover:border-purple-500 transition-all rounded-2xl font-bold flex items-center gap-2"
                >
                  <Plus size={20} /> Add Skill
                </button>
              )}
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black dark:text-white">Featured Projects</h3>
              <button className="text-purple-600 font-bold text-sm hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "SpatialOS Web", tags: ["Three.js", "React"], img: "https://picsum.photos/seed/p1/400/300" },
                { title: "NeuroMesh UI", tags: ["Figma", "Interaction"], img: "https://picsum.photos/seed/p2/400/300" }
              ].map((proj, i) => (
                <div key={i} className="group glass rounded-[2.5rem] p-4 border border-white/20 hover:shadow-xl transition-all cursor-pointer">
                  <div className="w-full h-48 rounded-[2rem] overflow-hidden mb-6">
                    <img src={proj.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={proj.title} />
                  </div>
                  <div className="px-2 pb-2">
                    <h4 className="text-xl font-bold mb-2 dark:text-white">{proj.title}</h4>
                    <div className="flex gap-2">
                      {proj.tags.map(t => (
                        <span key={t} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
