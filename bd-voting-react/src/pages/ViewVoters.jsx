import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ViewVoters = () => {
  const [voters, setVoters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchVoters();
  }, []);

  const fetchVoters = async () => {
    try {
      const response = await api.get('/voters');
      setVoters(response.data);
    } catch (err) {
      setError('Failed to fetch voters.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this voter?')) {
      try {
        await api.delete(`/voters/${id}`);
        setVoters(voters.filter(v => v.id !== id));
      } catch (err) {
        alert('Failed to delete voter.');
      }
    }
  };

  if (loading) return <div>Loading voters...</div>;

  return (
    <div>
      <h3 className="mb-4">Registered Voters</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="custom-card p-0 overflow-hidden">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="py-3">Name</th>
              <th className="py-3">NID Number</th>
              <th className="py-3">Email</th>
              <th className="py-3">Joined</th>
              <th className="px-4 py-3 text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            {voters.map((voter) => (
              <tr key={voter.id} className="align-middle">
                <td className="px-4">{voter.id}</td>
                <td className="fw-medium">{voter.name}</td>
                <td>{voter.nid}</td>
                <td>{voter.email}</td>
                <td>{new Date(voter.created_at).toLocaleDateString()}</td>
                <td className="px-4 text-end">
                  <button onClick={() => handleDelete(voter.id)} className="btn btn-sm btn-outline-danger">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {voters.length === 0 && (
              <tr>
                <td colSpan="6" className="text-center py-4 text-muted">No voters found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewVoters;
