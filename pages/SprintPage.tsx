
import React, { useState } from 'react';
import { 
  BarChart3, 
  Calendar, 
  Users, 
  ArrowRight, 
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
  Loader2,
  Rocket
} from 'lucide-react';
import { planSprint } from '../services/geminiService';

const SprintPage = ({ repoData }: any) => {
  const [isPlanning, setIsPlanning] = useState(false);
  const [sprintPlan, setSprintPlan] = useState<any>(null);

  const handleStartPlanning = async () => {
    if (!repoData) return;
    setIsPlanning(true);
    try {
      const plan = await planSprint(repoData.issues, repoData.contributors);
      setSprintPlan(plan);
    } catch (err) {
      console.error(err);
    } finally {
      setIsPlanning(false);
    }
  };

  if (!repoData) {
    return (
      <div className="h-full flex items-center justify-center p-8 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
        <p className="text-zinc-500">Please load a repository first.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Sprint Planner</h1>
          <p className="text-zinc-400 mt-1">Organize your next cycle with intelligent issue distribution.</p>
        </div>
        <button 
          onClick={handleStartPlanning}
          disabled={isPlanning}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all shadow-xl shadow-blue-900/20 disabled:opacity-50"
        >
          {isPlanning ? <Loader2 size={20} className="animate-spin" /> : <Sparkles size={20} />}
          <span>AI Sprint Generation</span>
        </button>
      </div>

      {!sprintPlan ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-blue-400">
              <Calendar size={20} />
            </div>
            <h3 className="font-semibold text-zinc-100">Ready Backlog</h3>
            <p className="text-sm text-zinc-500">{repoData.issues.length} candidate issues identified for the next sprint.</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-green-400">
              <Users size={20} />
            </div>
            <h3 className="font-semibold text-zinc-100">Available Talent</h3>
            <p className="text-sm text-zinc-500">{repoData.contributors.length} team members currently assigned to the repository.</p>
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col gap-4">
            <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-purple-400">
              <TrendingUp size={20} />
            </div>
            <h3 className="font-semibold text-zinc-100">Optimal Velocity</h3>
            <p className="text-sm text-zinc-500">AI can predict the healthiest load for your team based on issue metadata.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-3 bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 backdrop-blur-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Rocket size={120} />
               </div>
               <div className="relative z-10">
                <span className="text-[10px] uppercase font-bold text-blue-400 tracking-widest bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">Generated Proposal</span>
                <h2 className="text-4xl font-black text-white mt-4">{sprintPlan.sprint_name}</h2>
                <p className="text-zinc-400 mt-4 max-w-2xl leading-relaxed">{sprintPlan.summary}</p>
               </div>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 flex flex-col items-center justify-center gap-4">
               <div className="relative w-32 h-32">
                 <svg className="w-full h-full" viewBox="0 0 36 36">
                   <path
                     className="text-zinc-800"
                     strokeDasharray="100, 100"
                     strokeWidth="3"
                     stroke="currentColor"
                     fill="none"
                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                   />
                   <path
                     className="text-blue-500"
                     strokeDasharray={`${sprintPlan.health_score}, 100`}
                     strokeWidth="3"
                     strokeLinecap="round"
                     stroke="currentColor"
                     fill="none"
                     d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                   />
                 </svg>
                 <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <span className="text-3xl font-black text-white">{sprintPlan.health_score}%</span>
                   <span className="text-[10px] text-zinc-500 uppercase font-bold">Health</span>
                 </div>
               </div>
               <div className="flex items-center gap-2 text-zinc-400 text-xs">
                 <ShieldCheck size={14} className="text-green-400" />
                 Low Risk Sprint
               </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sprintPlan.assignments.map((asgn: any) => (
              <div key={asgn.member} className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden group hover:border-blue-500/30 transition-all">
                <div className="p-5 border-b border-zinc-800 bg-zinc-900/60 flex items-center justify-between">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center border border-zinc-700">
                         <span className="text-sm font-bold">{asgn.member[0].toUpperCase()}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="font-semibold text-zinc-100">{asgn.member}</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-tighter">Developer</span>
                      </div>
                   </div>
                   <div className="px-2 py-1 rounded bg-zinc-800 text-zinc-400 text-[10px] font-bold">
                     {asgn.issue_titles.length} TASKS
                   </div>
                </div>
                <div className="p-5 space-y-3">
                  {asgn.issue_titles.map((title: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-zinc-400 p-2 rounded-lg hover:bg-zinc-800/50 transition-colors">
                       <div className="w-5 h-5 rounded bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mt-0.5">
                          <Zap size={10} />
                       </div>
                       <span className="line-clamp-2">{title}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SprintPage;
