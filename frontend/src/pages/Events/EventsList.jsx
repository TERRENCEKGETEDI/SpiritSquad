import React, { useState, useEffect } from 'react';
import EventCard from '../../components/cards/EventCard';
import { getEvents, rsvpEvent } from '../../services/eventService';
import { useAuthContext } from '../../state/AuthContext';

const EventsList = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const eventsData = await getEvents();
        setEvents(eventsData);
      } catch (error) {
        console.error('Error fetching events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const handleRSVP = async (eventId) => {
    if (!user) {
      alert('Please login to RSVP for events');
      return;
    }

    try {
      await rsvpEvent(eventId);
      alert('Successfully RSVP\'d for the event!');
      // Refresh events to update RSVP count
      const eventsData = await getEvents();
      setEvents(eventsData);
    } catch (error) {
      console.error('Error RSVPing to event:', error);
      alert('Failed to RSVP. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="loading w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading events...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Upcoming Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(event => (
          <EventCard key={event.id} event={event} onRSVP={handleRSVP} />
        ))}
      </div>
    </div>
  );
};

export default EventsList;