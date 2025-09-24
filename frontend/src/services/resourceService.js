const API_BASE = 'http://localhost:5000/api/v1';

export const getResources = async () => {
  const response = await fetch(`${API_BASE}/resources`);
  if (!response.ok) {
    throw new Error('Failed to fetch resources');
  }
  return response.json();
};

export const uploadResource = async (resourceData) => {
  const token = localStorage.getItem('token');
  const formData = new FormData();
  formData.append('file', resourceData.file);
  formData.append('title', resourceData.title);
  formData.append('type', resourceData.type);
  formData.append('description', resourceData.description);
  if (resourceData.branch_id) {
    formData.append('branch_id', resourceData.branch_id);
  }

  const response = await fetch(`${API_BASE}/resources`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
    body: formData,
  });
  if (!response.ok) {
    throw new Error('Failed to upload resource');
  }
  return response.json();
};

export const updateResource = async (id, resourceData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/resources/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(resourceData),
  });
  if (!response.ok) {
    throw new Error('Failed to update resource');
  }
  return response.json();
};

export const deleteResource = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/resources/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to delete resource');
  }
  return response.json();
};

export const downloadResource = async (resourceId) => {
  const response = await fetch(`${API_BASE}/resources/${resourceId}/download`);
  if (!response.ok) {
    throw new Error('Failed to download resource');
  }
  return response.blob();
};