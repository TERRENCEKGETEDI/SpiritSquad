import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/cards/EventCard';
import NewsCard from '../components/cards/NewsCard';
import { getEvents, rsvpEvent } from '../services/eventService';
import { getNews } from '../services/newsService';
import { submitSponsorForm } from '../services/sponsorService';
import { useAuthContext } from '../state/AuthContext';

const Home = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sponsorForm, setSponsorForm] = useState({
    company: '',
    contact: '',
    email: '',
    level: 'Bronze'
  });
  const [sponsorSubmitting, setSponsorSubmitting] = useState(false);
  const { user } = useAuthContext();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsData, newsData] = await Promise.all([
          getEvents(),
          getNews()
        ]);
        setUpcomingEvents(eventsData.slice(0, 2));
        setLatestNews(newsData.slice(0, 2));
      } catch (error) {
        console.error('Error fetching data:', error);
        // Set some fallback data to prevent infinite loading
        setUpcomingEvents([]);
        setLatestNews([]);
      } finally {
        setLoading(false);
      }
    };

    // Add a timeout to prevent infinite loading
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 5000);

    fetchData();

    return () => clearTimeout(timeout);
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
      setUpcomingEvents(eventsData.slice(0, 2));
    } catch (error) {
      console.error('Error RSVPing to event:', error);
      alert('Failed to RSVP. Please try again.');
    }
  };

  const handleSponsorSubmit = async (e) => {
    e.preventDefault();
    setSponsorSubmitting(true);

    try {
      await submitSponsorForm(sponsorForm);
      alert('Thank you for your interest! Your sponsorship application has been submitted and will be reviewed by our team.');
      setSponsorForm({
        company: '',
        contact: '',
        email: '',
        level: 'Bronze'
      });
    } catch (error) {
      console.error('Error submitting sponsor form:', error);
      alert('Failed to submit sponsorship application. Please try again.');
    } finally {
      setSponsorSubmitting(false);
    }
  };

  const handleSponsorChange = (e) => {
    const { name, value } = e.target;
    setSponsorForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="loading w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading NaTeSA...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Hero Section */}
      <section className="text-center py-20 bg-gradient-to-br from-primary-color to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
        <div className="relative z-10 container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-pulse">
            Welcome to <span className="text-accent-color">NaTeSA</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering tertiary students with technology, innovation, and community building for a brighter future in tech.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/membership/application" className="btn btn-primary btn-lg rounded-full">
              Join Our Community
            </Link>
            <Link to="/about" className="btn btn-secondary btn-lg rounded-full">
              Learn More
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Latest News Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary-color mb-4">Latest News</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay updated with the latest announcements, achievements, and opportunities from NaTeSA.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {latestNews.map((news, index) => (
              <div key={news.id} style={{ animationDelay: `${index * 0.1}s` }} className="slide-in">
                <NewsCard news={news} />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/news" className="btn btn-primary rounded-full">
              View All News
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-primary-color mb-4">Upcoming Events</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Join us for exciting workshops, networking events, and learning opportunities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {upcomingEvents.map((event, index) => (
              <div key={event.id} style={{ animationDelay: `${index * 0.1}s` }} className="slide-in">
                <EventCard event={event} onRSVP={handleRSVP} />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/events" className="btn btn-primary rounded-full">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Sponsor Application Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-primary-color mb-4">Become a Sponsor</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Partner with NaTeSA to support the next generation of tech leaders. Your sponsorship helps us provide valuable resources and opportunities to students across South Africa.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Benefits */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-primary-color mb-4">Sponsorship Benefits</h3>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary-color rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-color">Bronze Level</h4>
                      <p className="text-gray-600 text-sm">Logo displayed on our website</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-accent-color rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-color">Silver Level</h4>
                      <p className="text-gray-600 text-sm">Logo on website + mentions in newsletters</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-success-color rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-primary-color">Gold Level</h4>
                      <p className="text-gray-600 text-sm">All Silver benefits + booth at events</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Application Form */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-xl font-bold text-primary-color mb-6">Apply for Sponsorship</h3>

                <form onSubmit={handleSponsorSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={sponsorForm.company}
                      onChange={handleSponsorChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      placeholder="Your Company Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      id="contact"
                      name="contact"
                      value={sponsorForm.contact}
                      onChange={handleSponsorChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      placeholder="Full Name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={sponsorForm.email}
                      onChange={handleSponsorChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                      placeholder="contact@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
                      Sponsorship Level *
                    </label>
                    <select
                      id="level"
                      name="level"
                      value={sponsorForm.level}
                      onChange={handleSponsorChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-color focus:border-transparent"
                    >
                      <option value="Bronze">Bronze - Logo on website</option>
                      <option value="Silver">Silver - Logo + newsletter mentions</option>
                      <option value="Gold">Gold - All benefits + event booth</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={sponsorSubmitting}
                    className="w-full btn btn-primary py-3 rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {sponsorSubmitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                </form>

                <p className="text-xs text-gray-500 mt-4">
                  * Required fields. Your application will be reviewed by our team within 3-5 business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary-color text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Tech Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of students who are building their future in technology with NaTeSA.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!user ? (
              <Link to="/auth/login" className="btn btn-success btn-lg rounded-full">
                Login to Access Member Features
              </Link>
            ) : (
              <>
                <Link to="/membership/application" className="btn btn-success btn-lg rounded-full">
                  Become a Member
                </Link>
                <Link to="/resources" className="btn btn-secondary btn-lg rounded-full">
                  Explore Resources
                </Link>
              </>
            )}
          </div>
          {!user && (
            <p className="text-sm mt-4 opacity-90">
              Already a member? <Link to="/auth/login" className="underline hover:no-underline">Login here</Link>
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;