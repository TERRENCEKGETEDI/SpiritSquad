import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const EventCard = ({ event, onRSVP }) => {
  const buttonText = event.userRsvped ? 'Cancel RSVP' : 'RSVP Now';

  return (
    <div className="card fade-in hover:shadow-xl transition-shadow duration-300">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-primary-color mb-2">{event.title}</h3>
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {new Date(event.date).toLocaleDateString()}
          </span>
          {event.time && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {event.location}
            </span>
          )}
        </div>
        <p className="text-gray-700 leading-relaxed mb-3">{event.description}</p>

        {event.creator && (
          <p className="text-sm text-gray-500 mb-3">
            Created by: <span className="font-medium">{event.creator.name}</span>
          </p>
        )}

        <div className="flex items-center justify-between text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {event.rsvpCount || 0} attending
          </span>
          <Link to={`/events/${event.id}`} className="text-primary-color hover:text-accent-color font-medium">
            View Details →
          </Link>
        </div>
      </div>
      <Button onClick={() => onRSVP(event.id)} variant="primary" size="sm" className="w-full">
        {buttonText}
      </Button>
    </div>
  );
};

export default EventCard;