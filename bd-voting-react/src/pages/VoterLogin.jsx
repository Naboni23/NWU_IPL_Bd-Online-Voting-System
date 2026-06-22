import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

const VoterLogin = () => {
  const [email, setEmail] = useState('naboni@gmail.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/voter-login', { email, password });
      login(response.data.token, response.data.user);
      navigate('/voter/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to login. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-light min-vh-100 d-flex flex-column align-items-center pt-5">
      <div className="container">
        <div className="custom-card p-4 col-md-6 offset-md-3">
          <div className="text-center mb-3">
            <img src="/src/assets/logo.png" alt="Logo" width="120" onError={(e) => e.target.style.display='none'} />
          </div>

          <h3 className="text-center mb-4">🗳️ Voter Login</h3>

          {error && <div className="alert alert-danger text-center">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input 
                type="email" 
                className="form-control" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                className="form-control" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary w-100 py-2" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="mt-4 text-center text-muted">
            New voter? <Link to="/voter/register" className="text-primary text-decoration-none">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoterLogin;
