const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:4000';

export type User = {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
  points: number;
  created_at: string;
};

export type LearningContent = {
  id: number;
  title: string;
  description: string;
  video_url: string;
  reward_points: number;
  created_at: string;
};

export type AdminStats = {
  userCount: number;
  totalVideoViews: number;
  videoStats: Array<{ id: number; title: string; viewCount: number }>;
  dailyViews: Array<{ date: string; count: number }>;
};

async function fetcher<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    credentials: 'include',
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`API error ${response.status}: ${body}`);
  }

  return response.json();
}

export const fetchUsers = () => fetcher<User[]>('/api/users');
export const fetchLearningContents = () => fetcher<LearningContent[]>('/api/learning-contents');
export const fetchAdminStats = () => fetcher<AdminStats>('/api/admin/stats');

export const postVideoViewLog = (payload: { user_id: number; content_id: number }) =>
  fetch(`${API_BASE}/api/video-view-logs`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    credentials: 'include',
  });
