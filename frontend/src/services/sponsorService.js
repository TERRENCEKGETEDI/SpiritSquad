const API_BASE = 'http://localhost:5000/api/v1';

export const submitSponsorForm = async (formData) => {
  const response = await fetch(`${API_BASE}/sponsors`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(formData),
  });
  if (!response.ok) {
    throw new Error('Failed to submit sponsor form');
  }
  return response.json();
};

export const getSponsorDashboard = async (sponsorId) => {
  const response = await fetch(`${API_BASE}/sponsors/${sponsorId}/dashboard`);
  if (!response.ok) {
    throw new Error('Failed to fetch sponsor dashboard');
  }
  return response.json();
};

export const getApprovedSponsors = async () => {
  const response = await fetch(`${API_BASE}/sponsors`);
  if (!response.ok) {
    throw new Error('Failed to fetch sponsors');
  }
  return response.json();
};

export const getPendingSponsors = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/sponsors/pending`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch pending sponsors');
  }
  return response.json();
};

export const approveSponsor = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/sponsors/${id}/approve`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to approve sponsor');
  }
  return response.json();
};

export const rejectSponsor = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/sponsors/${id}/reject`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to reject sponsor');
  }
  return response.json();
};