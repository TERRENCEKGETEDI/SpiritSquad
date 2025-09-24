// Branch service functions

const API_BASE = 'http://localhost:5000/api/v1';

export const getBranches = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch branches');
  }
  return response.json();
};

export const getBranchById = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches/${id}`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch branch');
  }
  return response.json();
};

export const createBranch = async (branchData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(branchData),
  });
  if (!response.ok) {
    throw new Error('Failed to create branch');
  }
  return response.json();
};

export const updateBranch = async (id, branchData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(branchData),
  });
  if (!response.ok) {
    throw new Error('Failed to update branch');
  }
  return response.json();
};

export const deleteBranch = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to delete branch');
  }
  return response.json();
};

export const getBranchStats = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/branches/${id}/stats`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch branch stats');
  }
  return response.json();
};