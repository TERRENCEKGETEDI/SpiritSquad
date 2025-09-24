// Member service functions

const API_BASE = 'http://localhost:5000/api/v1';

export const getMembers = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch members');
  }
  return response.json();
};

export const getMembersByBranch = async (branch) => {
  const response = await fetch(`${API_BASE}/members/branch/${branch}`);
  if (!response.ok) {
    throw new Error('Failed to fetch members by branch');
  }
  return response.json();
};

export const getAlumni = async () => {
  const response = await fetch(`${API_BASE}/members/alumni`);
  if (!response.ok) {
    throw new Error('Failed to fetch alumni');
  }
  return response.json();
};

export const updateMember = async (id, memberData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(memberData),
  });
  if (!response.ok) {
    throw new Error('Failed to update member');
  }
  return response.json();
};

export const deleteMember = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to delete member');
  }
  return response.json();
};

export const approveMember = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}/approve`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to approve member');
  }
  return response.json();
};

export const rejectMember = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}/reject`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to reject member');
  }
  return response.json();
};

export const moveToAlumni = async (id, graduationYear) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}/move-to-alumni`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({ graduationYear }),
  });
  if (!response.ok) {
    throw new Error('Failed to move member to alumni');
  }
  return response.json();
};

export const blockMember = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}/block`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to block member');
  }
  return response.json();
};

export const unblockMember = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/members/${id}/unblock`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to unblock member');
  }
  return response.json();
};