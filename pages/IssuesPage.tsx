
import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  ExternalLink, 
  Sparkles,
  RefreshCw,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { analyzeIssue } from '../services/geminiService';

const IssuesPage = ({ repoData, setRepoData }: any) => {
  const [analyzingId, setAnalyzingId] = useState<number | null>(null);
  const [analysisResult, setAnalysisResult] = useState<Record<number, any>>({});
  const [search, setSearch] = useState('');

  if (!repoData) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-zinc-900/20 rounded-3xl border border-dashed border-zinc-800">
        <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4 text-zinc-500">
          <AlertCircle size={32} />
        </div>
        <h2 className="text-xl font-semibold text-zinc-200">No Repository Loaded</h2>
        <p className="text-zinc-500 mt-2 max-w-sm">Please go to the "Repo Analysis" page and provide a GitHub URL to fetch issues.</p>
        <button className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition-colors">
          Go to Repo Analysis
        </button>
      </div>
    );
  }

  const handleAutopilot = async (issue: any) => {
    setAnalyzingId(issue.id);
    try {
      const result = await analyzeIssue(issue);
      setAnalysisResult(prev => ({ ...prev, [issue.id]: result }));
    } catch (err) {
      console.error(err);
    } finally {
      setAnalyzingId(null);
    }
  };

  const filteredIssues = repoData.issues.filter((i: any) => 
    i.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Issues</h1>
          <p className="text-zinc-400 mt-1">{repoData.owner}/{repoData.repoName} • {repoData.issues.length} Open</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-lg transition-all border border-zinc-700">
            <Filter size={18} />
            <span>Filter</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all shadow-lg shadow-blue-900/20">
            <Plus size={18} />
            <span>New Issue</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 shadow-inner">
        <Search size={18} className="text-zinc-500" />
        <input 
          type="text" 
          placeholder="Search issues by title..."
          className="bg-transparent border-none focus:outline-none flex-1 text-sm"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl overflow-hidden backdrop-blur-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zinc-800 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Labels</th>
              <th className="px-6 py-4">Assignee</th>
              <th className="px-6 py-4">AI Autopilot</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filteredIssues.map((issue: any) => (
              <React.Fragment key={issue.id}>
                <tr className="hover:bg-zinc-800/40 transition-colors group">
                  <td className="px-6 py-5">
                    <div className="flex flex-col gap-1">
                      <span className="font-medium text-zinc-100 group-hover:text-blue-400 transition-colors">
                        {issue.title}
                      </span>
                      <span className="text-xs text-zinc-500">#{issue.number} opened by {issue.user.login}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-xs">
                      {issue.state === 'open' ? (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full">
                          <Clock size={12} /> Open
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-zinc-500/10 text-zinc-400 border border-zinc-500/20 rounded-full">
                          <CheckCircle2 size={12} /> Closed
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-1">
                      {issue.labels.slice(0, 2).map((l: any) => (
                        <span key={l.name} className="px-2 py-0.5 rounded text-[10px] bg-zinc-800 border border-zinc-700 text-zinc-400">
                          {l.name}
                        </span>
                      ))}
                      {issue.labels.length > 2 && <span className="text-[10px] text-zinc-600">+{issue.labels.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    {issue.assignee ? (
                      <div className="flex items-center gap-2">
                        <img src={issue.assignee.avatar_url} className="w-6 h-6 rounded-full border border-zinc-700" alt="" />
                        <span className="text-xs text-zinc-300">{issue.assignee.login}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-zinc-600 italic">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <button 
                      onClick={() => handleAutopilot(issue)}
                      disabled={analyzingId === issue.id}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        analysisResult[issue.id]
                        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                        : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700 border border-zinc-700'
                      }`}
                    >
                      {analyzingId === issue.id ? (
                        <RefreshCw size={14} className="animate-spin" />
                      ) : (
                        <Sparkles size={14} className={analysisResult[issue.id] ? "text-blue-400" : "text-zinc-500"} />
                      )}
                      {analysisResult[issue.id] ? "Analysis Complete" : "Analyze AI"}
                    </button>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <a href={issue.html_url} target="_blank" rel="noopener noreferrer" className="p-2 text-zinc-500 hover:text-white inline-block">
                      <ExternalLink size={16} />
                    </a>
                  </td>
                </tr>
                {analysisResult[issue.id] && (
                  <tr className="bg-blue-600/5 border-l-4 border-l-blue-500">
                    <td colSpan={6} className="px-10 py-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div>
                          <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Summary</h4>
                          <p className="text-sm text-zinc-300 leading-relaxed">{analysisResult[issue.id].summary}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Suggested Solution</h4>
                          <p className="text-sm text-zinc-300 leading-relaxed">{analysisResult[issue.id].suggestion}</p>
                        </div>
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                            <span className="text-xs text-zinc-500 uppercase">Complexity</span>
                            <span className={`text-xs font-bold ${
                              analysisResult[issue.id].difficulty === 'Hard' ? 'text-red-400' :
                              analysisResult[issue.id].difficulty === 'Medium' ? 'text-yellow-400' : 'text-green-400'
                            }`}>{analysisResult[issue.id].difficulty}</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-zinc-900 rounded-lg border border-zinc-800">
                            <span className="text-xs text-zinc-500 uppercase">Effort</span>
                            <span className="text-xs font-bold text-blue-300">{analysisResult[issue.id].estimated_hours} Hours</span>
                          </div>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default IssuesPage;
