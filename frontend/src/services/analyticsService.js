const API_BASE = 'http://localhost:5000/api/v1';

export const getAnalytics = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/analytics`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch analytics');
  }
  return response.json();
};