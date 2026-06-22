import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const VoterRegister = () => {
  const [formData, setFormData] = useState({
    name: 'Naboni',
    nid: '1234567890',
    email: 'naboni@gmail.com',
    password: 'password123'
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const response = await api.post('/auth/voter-register', formData);
      setMessage(response.data.message);
      setTimeout(() => navigate('/voter/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to register. Please try again.');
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

          <h3 className="text-center mb-4">📝 Voter Registration</h3>

          {error && <div className="alert alert-danger text-center">{error}</div>}
          {message && <div className="alert alert-success text-center">{message}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">NID Number</label>
              <input type="text" name="nid" className="form-control" value={formData.nid} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="mb-4">
              <label className="form-label">Password</label>
              <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
            </div>
            <button type="submit" className="btn btn-success w-100 py-2" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>

          <p className="mt-4 text-center text-muted">
            Already registered? <Link to="/voter/login" className="text-primary text-decoration-none">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoterRegister;
