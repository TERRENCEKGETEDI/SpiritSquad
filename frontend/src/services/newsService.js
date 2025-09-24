const API_BASE = 'http://localhost:5000/api/v1';

export const getNews = async () => {
  const response = await fetch(`${API_BASE}/news`);
  if (!response.ok) {
    throw new Error('Failed to fetch news');
  }
  return response.json();
};

export const createNews = async (newsData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/news`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(newsData),
  });
  if (!response.ok) {
    throw new Error('Failed to create news');
  }
  return response.json();
};

export const updateNews = async (id, newsData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/news/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(newsData),
  });
  if (!response.ok) {
    throw new Error('Failed to update news');
  }
  return response.json();
};

export const deleteNews = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/news/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to delete news');
  }
  return response.json();
};