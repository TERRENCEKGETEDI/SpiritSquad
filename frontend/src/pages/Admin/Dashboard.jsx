import React, { useState, useEffect } from 'react';
import BarChart from '../../components/charts/BarChart';
import { getAnalytics } from '../../services/analyticsService';
import { getMembers } from '../../services/memberService';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState([]);
  const [pendingMembers, setPendingMembers] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [analyticsData, membersData] = await Promise.all([
          getAnalytics(),
          getMembers()
        ]);

        setAnalytics(analyticsData);

        // Count pending members
        const pendingCount = membersData.filter(member => member.status === 'Pending').length;
        setPendingMembers(pendingCount);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        // Fallback to empty data
        setAnalytics([]);
        setPendingMembers(0);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="loading w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Find values from analytics data
  const membersCount = analytics.find(item => item.label === 'Members')?.value || 0;
  const eventsCount = analytics.find(item => item.label === 'Events')?.value || 0;
  const resourcesCount = analytics.find(item => item.label === 'Resources')?.value || 0;
  const sponsorsCount = analytics.find(item => item.label === 'Sponsors')?.value || 0;

  return (
    <div className="fade-in">
      <h1 className="text-3xl font-bold mb-6 text-primary-color">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-primary-color mb-1">{pendingMembers}</h3>
          <p className="text-gray-600 font-medium">Pending Members</p>
          <p className="text-sm text-gray-500">Awaiting approval</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-primary-color mb-1">{membersCount}</h3>
          <p className="text-gray-600 font-medium">Total Members</p>
          <p className="text-sm text-gray-500">Active community</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-primary-color mb-1">{eventsCount}</h3>
          <p className="text-gray-600 font-medium">Total Events</p>
          <p className="text-sm text-gray-500">Organized activities</p>
        </div>

        <div className="card text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-primary-color mb-1">{resourcesCount}</h3>
          <p className="text-gray-600 font-medium">Total Resources</p>
          <p className="text-sm text-gray-500">Study materials</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-2xl font-bold mb-6 text-primary-color">Analytics Overview</h2>
        <BarChart data={analytics} />
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4 text-primary-color">Quick Actions</h3>
          <div className="space-y-3">
            <a href="/admin/members" className="btn btn-primary w-full text-left">Manage Members</a>
            <a href="/admin/events/add" className="btn btn-secondary w-full text-left">Create Event</a>
            <a href="/admin/news/add" className="btn btn-secondary w-full text-left">Post News</a>
            <a href="/admin/resources" className="btn btn-secondary w-full text-left">Upload Resources</a>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4 text-primary-color">Recent Activity</h3>
          <div className="space-y-3 text-sm text-gray-600">
            <p>• {eventsCount} events have been created</p>
            <p>• {membersCount} members registered</p>
            <p>• {resourcesCount} resources uploaded</p>
            <p>• {sponsorsCount} sponsors partnered</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;