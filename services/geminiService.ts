
import { GoogleGenAI, Type } from "@google/genai";

const API_BASE_URL = import.meta.env.VITE_API_URL;

// Initialize the Google GenAI client directly using the process.env.API_KEY as per guidelines.
export const getGeminiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
};

export const askAI = async (prompt: string, context?: string) => {
  const response = await fetch(`${API_BASE_URL}/ai/ask`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, context })
  });
  const data = await response.json();
  return data.answer;
};

export const analyzeIssue = async (issue: any) => {
  const response = await fetch(`${API_BASE_URL}/ai/github/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ repo_url: issue.html_url }) // Adjusting to match your main.py input
  });
  return response.json();
};

export const planSprint = async (issues: any[], team: any[]) => {
  const response = await fetch(`${API_BASE_URL}/ai/sprint-plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      team: team.map(t => t.login), 
      issues: issues.map(i => ({ title: i.title, body: i.body })) 
    })
  });

  if (!response.ok) throw new Error("Backend failed to plan sprint");
  return await response.json();
};

export const analyzeVisualBug = async (base64Image: string) => {
  try {
    // 1. Convert Base64 Data URL to a Blob
    const response = await fetch(base64Image);
    const blob = await response.blob();

    // 2. Prepare Multipart Form Data
    const formData = new FormData();
    formData.append('file', blob, 'screenshot.png');

    // 3. Send to your Python backend
    const apiResponse = await fetch(`${API_BASE_URL}/ai/vision`, {
    method: 'POST',
    body: formData,
    });

    if (!apiResponse.ok) {
      const errorData = await apiResponse.json();
      throw new Error(errorData.detail || 'Failed to analyze image');
    }

    const data = await apiResponse.json();
    return data.analysis;
  } catch (error) {
    console.error("Visual Analysis Error:", error);
    throw error;
  }
};