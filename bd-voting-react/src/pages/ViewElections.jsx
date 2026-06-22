import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const ViewElections = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const response = await api.get('/elections');
      setElections(response.data);
    } catch (err) {
      setError('Failed to fetch elections.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this election? This will also delete all associated candidates and votes.')) {
      try {
        await api.delete(`/elections/${id}`);
        setElections(elections.filter(e => e.id !== id));
      } catch (err) {
        alert('Failed to delete election.');
      }
    }
  };

  if (loading) return <div>Loading elections...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="m-0">All Elections</h3>
        <Link to="/admin/elections/add" className="btn btn-primary">➕ Add Election</Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="custom-card p-0 overflow-hidden">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="py-3">Title</th>
              <th className="py-3">Dates</th>
              <th className="py-3">Status</th>
              <th className="px-4 py-3 text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {elections.map((election) => {
              const startDate = new Date(election.start_date).toLocaleDateString();
              const endDate = new Date(election.end_date).toLocaleDateString();
              return (
                <tr key={election.id} className="align-middle">
                  <td className="px-4">{election.id}</td>
                  <td className="fw-medium">{election.title}</td>
                  <td>{startDate} — {endDate}</td>
                  <td>
                    <span className={`badge bg-${election.status === 'active' ? 'success' : 'secondary'} rounded-pill px-3`}>
                      {election.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 text-end">
                    <div className="d-flex justify-content-end gap-2">
                      {/* Will build candidates view in Phase 7 */}
                      <Link to={`/admin/candidates/${election.id}`} className="btn btn-sm btn-outline-info">Candidates</Link>
                      <Link to={`/admin/elections/edit/${election.id}`} className="btn btn-sm btn-outline-secondary">Edit</Link>
                      <button onClick={() => handleDelete(election.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {elections.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-4 text-muted">No elections found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewElections;
