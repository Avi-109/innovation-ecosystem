
import React from 'react';
import { Hero3D } from '../components/Hero3D';
import { ArrowRight, Sparkles, Zap, Shield } from 'lucide-react';

interface HomeProps {
  onFindTeam: () => void;
  onJoinCommunity: () => void;
}

export const Home: React.FC<HomeProps> = ({ onFindTeam, onJoinCommunity }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-20">
      <Hero3D />
      
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-purple-600 dark:text-purple-300 text-sm font-semibold mb-8 animate-bounce">
          <Sparkles size={16} />
          <span>The future of collaboration is here</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.1]">
          Connect. <span className="gradient-text">Collaborate.</span> <br /> Create the Future.
        </h1>
        
        <p className="text-xl text-slate-600 dark:text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
          Innovative Minds is the 3D hub for students, designers, and developers to find their perfect startup team and ship the next big idea.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <button 
            onClick={onFindTeam}
            className="group relative px-10 py-5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold text-lg shadow-2xl hover:scale-105 transition-all overflow-hidden"
          >
            <div className="relative z-10 flex items-center gap-2">
              Find Your Team <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
          <button 
            onClick={onJoinCommunity}
            className="px-10 py-5 glass dark:text-white rounded-2xl font-bold text-lg hover:bg-black/5 dark:hover:bg-white/10 transition-all border border-slate-200/50 dark:border-white/10"
          >
            Join the Community
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative z-10 mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-6xl w-full pb-20">
        {[
          { icon: <Users className="text-blue-500" />, label: "Members", value: "10k+", desc: "Innovators waiting for you." },
          { icon: <Rocket className="text-purple-500" />, label: "Startups", value: "450+", desc: "Born right here on Innovative Minds." },
          { icon: <Zap className="text-amber-500" />, label: "Hackathons", value: "85+", desc: "Available for collaboration." }
        ].map((stat, i) => (
          <div key={i} className="glass p-8 rounded-3xl hover:translate-y-[-8px] transition-all group border border-white/20">
            <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              {stat.icon}
            </div>
            <h3 className="text-3xl font-black mb-2 dark:text-white">{stat.value}</h3>
            <p className="font-bold text-lg text-slate-800 dark:text-slate-200 mb-2">{stat.label}</p>
            <p className="text-slate-500 dark:text-slate-400">{stat.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Internal icons needed for stats
const Users = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const Rocket = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-5c1.62-2.2 5-3 5-3"/><path d="M12 15v5s3.03-.55 5-2c2.2-1.62 3-5 3-5"/></svg>;
