
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ListTodo, 
  Rocket, 
  Github, 
  Bug, 
  Terminal,
  Settings,
  Menu,
  X,
  ChevronRight,
  BrainCircuit,
  Zap
} from 'lucide-react';
import ConsolePage from './pages/ConsolePage';
import IssuesPage from './pages/IssuesPage';
import SprintPage from './pages/SprintPage';
import GithubPage from './pages/GithubPage';
import VisualPage from './pages/VisualPage';
import { GithubIssue, TeamMember } from './types';

const SidebarItem = ({ to, icon: Icon, label, active }: any) => (
  <Link
    to={to}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
      active 
        ? 'bg-zinc-800 text-blue-400 border border-zinc-700' 
        : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
    }`}
  >
    <Icon size={20} />
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const location = useLocation();

  return (
    // 1. Changed h-full to h-screen to ensure absolute viewport height
    <div className="flex h-screen w-screen bg-zinc-950 overflow-hidden text-zinc-100">
      {/* Sidebar - z-index ensures it doesn't block clicks when closing */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } border-r border-zinc-800 bg-zinc-950/50 backdrop-blur-xl transition-all duration-300 flex flex-col z-30`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Zap size={24} className="text-white" />
          </div>
          {isSidebarOpen && <span className="text-xl font-bold tracking-tight text-white">JiraX <span className="text-blue-500">AI</span></span>}
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          <SidebarItem to="/" icon={Terminal} label="AI Console" active={location.pathname === '/'} />
          <SidebarItem to="/issues" icon={ListTodo} label="Issues" active={location.pathname === '/issues'} />
          <SidebarItem to="/sprint" icon={Rocket} label="Sprint Planner" active={location.pathname === '/sprint'} />
          <SidebarItem to="/github" icon={Github} label="Repo Analysis" active={location.pathname === '/github'} />
          <SidebarItem to="/visual" icon={Bug} label="Visual Bug" active={location.pathname === '/visual'} />
        </nav>

        <div className="p-4 border-t border-zinc-800">
           <div className={`flex items-center gap-3 p-2 text-xs text-zinc-500`}>
              <BrainCircuit size={16} />
              {isSidebarOpen && <span>Gemini 3 Powered</span>}
           </div>
        </div>
      </aside>

      {/* Main Content */}
      {/* 2. Added relative and min-w-0 to prevent flex-growth issues */}
      <main className="flex-1 flex flex-col min-w-0 relative h-screen">
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/50 backdrop-blur-md z-20">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <Menu size={20} />
            </button>
            <div className="text-sm font-medium text-zinc-400 flex items-center gap-2">
              <span>Organization</span>
              <ChevronRight size={14} />
              <span className="text-zinc-100">JiraX Pro</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center font-bold text-xs">
                JD
             </div>
          </div>
        </header>

        {/* 3. The Scroll Container - Changed to flex-1 and overflow-y-auto */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
};

const App = () => {
  const [repoData, setRepoData] = useState<{
    issues: GithubIssue[];
    contributors: TeamMember[];
    repoName: string;
    owner: string;
  } | null>(null);

  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<ConsolePage repoData={repoData} />} />
          <Route path="/issues" element={<IssuesPage repoData={repoData} setRepoData={setRepoData} />} />
          <Route path="/sprint" element={<SprintPage repoData={repoData} />} />
          <Route path="/github" element={<GithubPage repoData={repoData} setRepoData={setRepoData} />} />
          <Route path="/visual" element={<VisualPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
