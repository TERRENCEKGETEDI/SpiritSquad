import React, { useState, useEffect } from 'react';
import Button from '../../components/ui/Button';
import { getPendingSponsors, approveSponsor, rejectSponsor } from '../../services/sponsorService';

const Sponsors = () => {
  const [pendingSponsors, setPendingSponsors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPendingSponsors = async () => {
      try {
        const data = await getPendingSponsors();
        setPendingSponsors(data);
      } catch (err) {
        setError('Failed to load pending sponsors');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPendingSponsors();
  }, []);

  const handleApprove = async (id) => {
    try {
      await approveSponsor(id);
      setPendingSponsors(pendingSponsors.filter(sponsor => sponsor.id !== id));
      alert('Sponsor approved successfully');
    } catch (err) {
      alert('Failed to approve sponsor');
      console.error(err);
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectSponsor(id);
      setPendingSponsors(pendingSponsors.filter(sponsor => sponsor.id !== id));
      alert('Sponsor rejected successfully');
    } catch (err) {
      alert('Failed to reject sponsor');
      console.error(err);
    }
  };

  if (loading) {
    return <div>Loading sponsors...</div>;
  }

  if (error) {
    return <div className="text-red-500">{error}</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Manage Sponsors</h1>
      {pendingSponsors.length === 0 ? (
        <p>No pending sponsors to review.</p>
      ) : (
        <div className="space-y-4">
          {pendingSponsors.map(sponsor => (
            <div key={sponsor.id} className="bg-white p-4 shadow rounded flex justify-between items-center">
              <div>
                <p className="font-bold">{sponsor.company}</p>
                <p>Contact: {sponsor.contact}</p>
                <p>Email: {sponsor.email}</p>
                <p>Level: {sponsor.level}</p>
              </div>
              <div className="space-x-2">
                <Button onClick={() => handleApprove(sponsor.id)}>Approve</Button>
                <Button onClick={() => handleReject(sponsor.id)} variant="secondary">Reject</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Sponsors;