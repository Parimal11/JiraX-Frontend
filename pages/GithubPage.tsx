
import React, { useState } from 'react';
import { Github, Search, Loader2, CheckCircle, AlertCircle, TrendingUp, Info } from 'lucide-react';
import { fetchRepoData } from '../services/githubService';

const GithubPage = ({ repoData, setRepoData }: any) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!url.trim()) return;
    setLoading(true);
    setError('');
    try {
      const data = await fetchRepoData(url);
      setRepoData({
        issues: data.issues,
        contributors: data.contributors,
        repoName: data.repo,
        owner: data.owner
      });
    } catch (err) {
      setError('Could not fetch repository. Check the URL and your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-zinc-900 border border-zinc-800 rounded-3xl mb-4 text-white shadow-2xl">
           <Github size={40} />
        </div>
        <h1 className="text-5xl font-black text-white tracking-tight">Connect Repository</h1>
        <p className="text-zinc-500 text-lg max-w-xl mx-auto">Link any public GitHub repository to unleash the power of JiraX AI on your backlog.</p>
      </div>

      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-all duration-500"></div>
        <div className="relative bg-zinc-900 border border-zinc-800 p-8 rounded-3xl shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-zinc-500">
                <Github size={20} />
              </div>
              <input
                type="text"
                placeholder="https://github.com/facebook/react"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-blue-900/20"
            >
              {loading ? <Loader2 size={20} className="animate-spin" /> : <Search size={20} />}
              <span>Analyze Now</span>
            </button>
          </div>

          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}

          {repoData && !loading && (
            <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm">
              <CheckCircle size={18} />
              Successfully linked {repoData.owner}/{repoData.repoName}
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-3xl space-y-4">
           <div className="flex items-center gap-3 text-blue-400 font-bold text-sm uppercase tracking-widest">
              <TrendingUp size={16} />
              Why connect?
           </div>
           <ul className="space-y-4">
              {[
                "AI-driven prioritization of open issues",
                "Automated PR summaries and risk checks",
                "Instant sprint health calculation",
                "Developer workload balancing"
              ].map((text, idx) => (
                <li key={idx} className="flex items-start gap-3 text-zinc-400">
                   <div className="mt-1 text-blue-500"><CheckCircle size={14} /></div>
                   <span className="text-sm">{text}</span>
                </li>
              ))}
           </ul>
        </div>
        <div className="bg-zinc-900/30 border border-zinc-800 p-8 rounded-3xl space-y-4">
           <div className="flex items-center gap-3 text-zinc-400 font-bold text-sm uppercase tracking-widest">
              <Info size={16} />
              Pro Tips
           </div>
           <p className="text-zinc-500 text-sm leading-relaxed">
             For best results, connect repositories with descriptive issue titles and labels. JiraX AI uses these to categorize and estimate tasks effectively.
           </p>
           <div className="pt-4 flex gap-4">
              <div className="px-3 py-1 bg-zinc-800 rounded text-[10px] text-zinc-500 font-bold uppercase">Rate Limited</div>
              <div className="px-3 py-1 bg-zinc-800 rounded text-[10px] text-zinc-500 font-bold uppercase">Public Only</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default GithubPage;
