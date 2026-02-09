
import { GithubIssue, TeamMember } from '../types';

const GITHUB_TOKEN = process.env.GITHUB_TOKEN || "";

export const fetchRepoData = async (repoUrl: string) => {
  try {
    // Extract owner and repo name
    const parts = repoUrl.replace('https://github.com/', '').split('/');
    if (parts.length < 2) throw new Error("Invalid GitHub URL");
    const [owner, repo] = parts;

    const headers: any = {};
    if (GITHUB_TOKEN) {
      headers['Authorization'] = `token ${GITHUB_TOKEN}`;
    }

    // Fetch issues
    const issuesResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/issues?state=open&per_page=50`, { headers });
    if (!issuesResponse.ok) throw new Error("Failed to fetch issues");
    const issues: GithubIssue[] = await issuesResponse.json();

    // Fetch contributors (as team members)
    const membersResponse = await fetch(`https://api.github.com/repos/${owner}/${repo}/contributors?per_page=10`, { headers });
    const contributors: TeamMember[] = await membersResponse.json();

    return { issues, contributors, owner, repo };
  } catch (error) {
    console.error("Error fetching GitHub data:", error);
    throw error;
  }
};
