import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import { getEvents, deleteEvent, getEventRSVPs } from '../../services/eventService';
import { useAuthContext } from '../../state/AuthContext';

const Events = () => {
  const { isAdmin } = useAuthContext();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [rsvpUsers, setRsvpUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const eventsData = await getEvents();
      setEvents(eventsData);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const handleEdit = (event) => {
    navigate(`/admin/events/edit/${event.id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await deleteEvent(id);
        fetchEvents();
      } catch (error) {
        console.error('Error deleting event:', error);
      }
    }
  };

  const handleViewRSVPs = async (event) => {
    try {
      const response = await getEventRSVPs(event.id);
      setRsvpUsers(response.rsvps);
      setFilteredUsers(response.rsvps);
      setSelectedEvent(event);
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching RSVPs:', error);
      alert('Failed to load RSVPs');
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term.trim() === '') {
      setFilteredUsers(rsvpUsers);
    } else {
      const filtered = rsvpUsers.filter(user =>
        user.name.toLowerCase().includes(term.toLowerCase()) ||
        user.email.toLowerCase().includes(term.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Manage Events</h1>
      {isAdmin() && (
        <Button onClick={() => navigate('/admin/events/add')} className="mb-4">Add Event</Button>
      )}
      <div className="space-y-4">
        {events.map(event => (
          <div key={event.id} className="bg-white p-4 shadow rounded flex justify-between items-center">
            <div>
              <h3 className="font-bold">{event.title}</h3>
              <p className="text-sm text-gray-600">{event.date} at {event.time}</p>
              <p className="text-sm">{event.location}</p>
              <p className="text-sm text-gray-500">{event.rsvpCount || 0} RSVPs</p>
            </div>
            <div className="space-x-2">
              {isAdmin() && (
                <>
                  <Button onClick={() => handleViewRSVPs(event)} variant="secondary">View RSVPs</Button>
                  <Button onClick={() => handleEdit(event)} variant="secondary">Edit</Button>
                  <Button onClick={() => handleDelete(event.id)} variant="danger">Delete</Button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={`RSVPs for ${selectedEvent?.title}`}>
        <div className="space-y-4">
          <Input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
          />
          <div className="max-h-96 overflow-y-auto">
            {filteredUsers.length === 0 ? (
              <p className="text-gray-500">No RSVPs found</p>
            ) : (
              <ul className="space-y-2">
                {filteredUsers.map(user => (
                  <li key={user.id} className="bg-gray-50 p-3 rounded">
                    <p className="font-medium">{user.name}</p>
                    <p className="text-sm text-gray-600">{user.email}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Events;