const API_BASE = 'http://localhost:5000/api/v1';

export const getLeadership = async () => {
  const response = await fetch(`${API_BASE}/leadership`);
  if (!response.ok) {
    throw new Error('Failed to fetch leadership');
  }
  return response.json();
};