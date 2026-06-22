import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ totalVoters: 0, totalElections: 0, totalVotes: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await api.get('/admin/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Error fetching admin stats:', err);
      setError('Failed to load statistics.');
    } finally {
      setLoading(false);
    }
  };

  const handleResetVotes = async () => {
    if (window.confirm('Are you sure you want to reset ALL votes? This cannot be undone.')) {
      try {
        await api.post('/votes/reset');
        fetchStats(); // Refresh stats
        alert('All votes have been reset successfully.');
      } catch (err) {
        alert('Failed to reset votes.');
      }
    }
  };

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="m-0">Admin Dashboard</h3>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="custom-card p-4 text-center">
            <h6 className="text-muted text-uppercase fw-bold mb-2">Total Voters</h6>
            <h2 className="text-primary fw-bold mb-0">{stats.totalVoters}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="custom-card p-4 text-center">
            <h6 className="text-muted text-uppercase fw-bold mb-2">Total Elections</h6>
            <h2 className="text-success fw-bold mb-0">{stats.totalElections}</h2>
          </div>
        </div>
        <div className="col-md-4">
          <div className="custom-card p-4 text-center">
            <h6 className="text-muted text-uppercase fw-bold mb-2">Total Votes</h6>
            <h2 className="text-warning fw-bold mb-0">{stats.totalVotes}</h2>
          </div>
        </div>
      </div>

      <div className="custom-card p-4 mb-4">
        <h5 className="mb-4">Quick Actions</h5>
        <div className="d-flex flex-wrap gap-2">
          <Link to="/admin/elections/add" className="btn btn-primary px-4">➕ Add Election</Link>
          <Link to="/admin/candidates/add" className="btn btn-success px-4">👤 Add Candidate</Link>
          <Link to="/admin/elections" className="btn btn-outline-secondary px-4">📋 View All</Link>
          <Link to="/admin/results" className="btn btn-outline-dark px-4">📊 Results</Link>
        </div>
      </div>

      <hr className="my-5" />
      
      <div>
        <h5 className="text-danger mb-3">Danger Zone</h5>
        <button onClick={handleResetVotes} className="btn btn-danger">
          🔄 Reset All Votes
        </button>
      </div>

    </div>
  );
};

export default AdminDashboard;
