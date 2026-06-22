import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const ViewResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await api.get('/votes/results');
      setResults(response.data);
    } catch (err) {
      setError('Failed to fetch results.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Loading results...</div>;

  return (
    <div>
      <h3 className="mb-4">Election Results</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="custom-card p-0 overflow-hidden">
        <table className="table table-hover mb-0">
          <thead className="table-light">
            <tr>
              <th className="px-4 py-3">Election Title</th>
              <th className="py-3">Candidate Name</th>
              <th className="px-4 py-3 text-end">Total Votes</th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => (
              <tr key={index} className="align-middle">
                <td className="px-4 fw-bold">{result.election}</td>
                <td>{result.candidate}</td>
                <td className="px-4 text-end">
                  <span className="badge bg-primary rounded-pill px-3 py-2 fs-6">
                    {result.votes}
                  </span>
                </td>
              </tr>
            ))}
            {results.length === 0 && (
              <tr>
                <td colSpan="3" className="text-center py-4 text-muted">No results found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ViewResults;
