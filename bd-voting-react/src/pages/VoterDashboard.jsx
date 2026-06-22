import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const VoterDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [hasVoted, setHasVoted] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // 1. Fetch current active election
      const electionRes = await api.get('/elections/current');
      if (!electionRes.data) {
        setLoading(false);
        return; // No active election
      }
      
      const currentElection = electionRes.data;
      setElection(currentElection);

      // 2. Check if user already voted in this election
      const voteCheckRes = await api.get(`/votes/check/${currentElection.id}`);
      setHasVoted(voteCheckRes.data.hasVoted);

      // 3. Fetch candidates for this election
      const candidatesRes = await api.get(`/candidates/election/${currentElection.id}`);
      setCandidates(candidatesRes.data);
      
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Failed to load election data.');
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (e) => {
    e.preventDefault();
    if (!selectedCandidate) {
      setError('Please select a candidate first.');
      return;
    }

    try {
      const response = await api.post('/votes', {
        candidate_id: selectedCandidate,
        election_id: election.id
      });
      setMessage(response.data.message);
      setHasVoted(true);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to submit vote.');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (loading) {
    return <div className="text-center mt-5">Loading dashboard...</div>;
  }

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        
        {/* Header Replaces dashboard-header */}
        <div className="bg-gradient-blue text-white p-4 rounded-4 shadow-sm mb-4 d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div>
            <h2 className="mb-1">🗳️ Voter Dashboard</h2>
            <h5 className="mb-0 fw-normal">Welcome, {user?.name} 👋</h5>
          </div>
          <div className="d-flex align-items-center gap-3">
            <img src="/src/assets/logo.png" alt="Logo" style={{ height: '60px' }} onError={(e) => e.target.style.display='none'} />
            <button onClick={handleLogout} className="btn btn-outline-light btn-round">Logout</button>
          </div>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}

        {election ? (
          <>
            <div className="mb-4">
              <h4>📢 Current election: <strong>{election.title}</strong></h4>
              <p className="text-muted">
                🗓 Date: {new Date(election.start_date).toLocaleDateString()} ➝ {new Date(election.end_date).toLocaleDateString()}
              </p>
            </div>

            {hasVoted ? (
              <div className="alert alert-info text-center py-4 fs-5 rounded-4 shadow-sm">
                ✅ You have already voted in this election. Thank you for your participation!
              </div>
            ) : (
              <form onSubmit={handleVote}>
                <div className="row g-4">
                  {candidates.map((candidate) => (
                    <div className="col-md-6" key={candidate.id}>
                      <label 
                        className={`custom-card p-3 d-flex align-items-center cursor-pointer border ${selectedCandidate == candidate.id ? 'border-primary border-2 bg-light' : 'border-transparent'}`}
                        style={{ cursor: 'pointer' }}
                      >
                        <input 
                          type="radio" 
                          name="candidate" 
                          value={candidate.id}
                          className="form-check-input mt-0 me-3 fs-4"
                          onChange={(e) => setSelectedCandidate(e.target.value)}
                          required
                        />
                        
                        {candidate.logo ? (
                          <img 
                            src={`/uploads/${candidate.logo}`} 
                            alt="Logo" 
                            className="rounded-circle me-3 object-fit-cover" 
                            style={{ width: '60px', height: '60px' }}
                          />
                        ) : (
                          <div className="bg-secondary rounded-circle me-3 d-flex align-items-center justify-content-center text-white" style={{ width: '60px', height: '60px' }}>
                            No Logo
                          </div>
                        )}

                        <div className="flex-grow-1">
                          <h5 className="mb-0">{candidate.name}</h5>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>

                {candidates.length > 0 ? (
                  <div className="text-center mt-5">
                    <button type="submit" className="btn btn-success btn-lg btn-round px-5 shadow-sm">
                      ✅ Cast Vote
                    </button>
                  </div>
                ) : (
                  <div className="alert alert-warning text-center">No candidates available for this election yet.</div>
                )}
              </form>
            )}
          </>
        ) : (
          <div className="alert alert-warning text-center py-4 rounded-4 shadow-sm fs-5">
            ⚠ No election is running right now.
          </div>
        )}

      </div>
    </div>
  );
};

export default VoterDashboard;
