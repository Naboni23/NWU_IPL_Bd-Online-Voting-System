import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const ViewCandidates = () => {
  const { electionId } = useParams();
  const [candidates, setCandidates] = useState([]);
  const [election, setElection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, [electionId]);

  const fetchData = async () => {
    try {
      // Fetch election details
      const elRes = await api.get(`/elections/${electionId}`);
      setElection(elRes.data);

      // Fetch candidates for this election
      const candRes = await api.get(`/candidates/election/${electionId}`);
      setCandidates(candRes.data);
    } catch (err) {
      setError('Failed to fetch data.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading candidates...</div>;

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="m-0">Candidates for: {election?.title}</h3>
        <div>
          <Link to="/admin/candidates/add" className="btn btn-success me-2">➕ Add Candidate</Link>
          <Link to="/admin/elections" className="btn btn-secondary">🔙 Back to Elections</Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="custom-card p-0 overflow-hidden">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="py-3">Logo</th>
              <th className="py-3">Candidate Name</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr key={candidate.id} className="align-middle">
                <td className="px-4">{candidate.id}</td>
                <td>
                  <img 
                    src={`/uploads/${candidate.logo}`} 
                    alt="Logo" 
                    className="rounded-circle object-fit-cover shadow-sm"
                    style={{ width: '50px', height: '50px' }} 
                  />
                </td>
                <td className="fw-medium">{candidate.name}</td>
              </tr>
            ))}
            {candidates.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-4 text-muted">No candidates registered for this election.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewCandidates;
