import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

const AddCandidate = () => {
  const [elections, setElections] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    election_id: ''
  });
  const [logo, setLogo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch elections to populate the dropdown
    const fetchElections = async () => {
      try {
        const response = await api.get('/elections');
        // Only show active elections to add candidates to? (Original allowed all)
        setElections(response.data);
      } catch (err) {
        setError('Failed to fetch elections.');
      }
    };
    fetchElections();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setLogo(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    if (!logo) {
      setError('Please select a logo for the candidate.');
      setLoading(false);
      return;
    }

    const data = new FormData();
    data.append('name', formData.name);
    data.append('election_id', formData.election_id);
    data.append('logo', logo);

    try {
      await api.post('/candidates', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      setMessage('Candidate added successfully!');
      // Reset form
      setFormData({ name: '', election_id: '' });
      setLogo(null);
      document.getElementById('logoFile').value = '';
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add candidate.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4">Add Candidate</h3>
      
      <div className="custom-card p-4 col-lg-6">
        {error && <div className="alert alert-danger">{error}</div>}
        {message && <div className="alert alert-success">{message}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Select Election</label>
            <select 
              name="election_id" 
              className="form-select" 
              value={formData.election_id}
              onChange={handleChange} 
              required
            >
              <option value="">-- Select Election --</option>
              {elections.map((el) => (
                <option key={el.id} value={el.id}>{el.title}</option>
              ))}
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Candidate Name</label>
            <input 
              type="text" 
              name="name" 
              className="form-control" 
              value={formData.name}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Candidate Logo</label>
            <input 
              type="file" 
              id="logoFile"
              name="logo" 
              className="form-control" 
              onChange={handleFileChange} 
              accept="image/*"
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Add Candidate'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCandidate;
