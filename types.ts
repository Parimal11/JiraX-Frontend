
export interface GithubIssue {
  id: number;
  number: number;
  title: string;
  body: string;
  state: 'open' | 'closed';
  user: {
    login: string;
    avatar_url: string;
  };
  labels: { name: string; color: string }[];
  updated_at: string;
  assignee: { login: string; avatar_url: string } | null;
  html_url: string;
}

export interface TeamMember {
  login: string;
  id: number;
  avatar_url: string;
  role?: string;
}

export interface SprintPlan {
  id: string;
  name: string;
  issues: GithubIssue[];
  assignments: Record<string, string[]>; // login -> [issue title]
  health: number; // 0-100
  summary: string;
}

export interface RepoAnalysis {
  open_issues: GithubIssue[];
  risk_summary: string;
  suggested_sprint: SprintPlan | null;
}
