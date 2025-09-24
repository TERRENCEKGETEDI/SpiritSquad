import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { getEvents, rsvpEvent } from '../../services/eventService';
import { useAuthContext } from '../../state/AuthContext';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rsvpLoading, setRsvpLoading] = useState(false);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const eventsData = await getEvents();
        const foundEvent = eventsData.find(e => e.id.toString() === id);
        if (foundEvent) {
          setEvent(foundEvent);
        } else {
          console.error('Event not found');
        }
      } catch (error) {
        console.error('Error fetching event:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleRSVP = async () => {
    if (!user) {
      alert('Please login to RSVP for events');
      return;
    }

    setRsvpLoading(true);
    try {
      await rsvpEvent(event.id);
      alert('Successfully RSVP\'d for the event!');
      // Refresh event data to update RSVP count
      const eventsData = await getEvents();
      const updatedEvent = eventsData.find(e => e.id.toString() === id);
      if (updatedEvent) {
        setEvent(updatedEvent);
      }
    } catch (error) {
      console.error('Error RSVPing to event:', error);
      alert('Failed to RSVP. Please try again.');
    } finally {
      setRsvpLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="loading w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading event details...</p>
        </div>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4">Event Not Found</h1>
        <p className="text-gray-600">The event you're looking for doesn't exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold mb-6 text-primary-color">{event.title}</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-lg"><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</span>
            </div>

            {event.time && (
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg"><strong>Time:</strong> {event.time}</span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <svg className="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-lg"><strong>Location:</strong> {event.location}</span>
            </div>

            {event.creator && (
              <div className="flex items-center gap-3">
                <svg className="w-6 h-6 text-primary-color" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className="text-lg"><strong>Created by:</strong> {event.creator.name}</span>
              </div>
            )}
          </div>

          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Event Stats</h3>
            <div className="space-y-2">
              <p className="text-lg"><strong>RSVP Count:</strong> {event.rsvpCount || 0}</p>
              <p className="text-sm text-gray-600">People attending this event</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Description</h2>
          <p className="text-gray-700 leading-relaxed text-lg">{event.description}</p>
        </div>

        <div className="flex justify-center">
          <Button
            onClick={handleRSVP}
            disabled={rsvpLoading}
            size="lg"
            className="px-8 py-3"
          >
            {rsvpLoading ? 'RSVPing...' : 'RSVP for Event'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;