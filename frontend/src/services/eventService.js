const API_BASE = 'http://localhost:5000/api/v1';

export const getEvents = async () => {
  const response = await fetch(`${API_BASE}/events`);
  if (!response.ok) {
    throw new Error('Failed to fetch events');
  }
  return response.json();
};

export const rsvpEvent = async (eventId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/events/${eventId}/rsvp`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to RSVP to event');
  }
  return response.json();
};

export const createEvent = async (eventData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/events`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(eventData),
  });
  if (!response.ok) {
    throw new Error('Failed to create event');
  }
  return response.json();
};

export const updateEvent = async (id, eventData) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/events/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(eventData),
  });
  if (!response.ok) {
    throw new Error('Failed to update event');
  }
  return response.json();
};

export const deleteEvent = async (id) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/events/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to delete event');
  }
  return response.json();
};

export const getEventRSVPs = async (eventId) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`${API_BASE}/events/${eventId}/rsvps`, {
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Failed to fetch event RSVPs');
  }
  return response.json();
};