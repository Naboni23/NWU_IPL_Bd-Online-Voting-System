import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

const AddElection = () => {
  const [formData, setFormData] = useState({
    title: '',
    start_date: '',
    end_date: '',
    status: 'inactive'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/elections', formData);
      navigate('/admin/elections');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add election.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4">Add Election</h3>
      
      <div className="custom-card p-4 col-lg-6">
        {error && <div className="alert alert-danger">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Election Title</label>
            <input 
              type="text" 
              name="title" 
              className="form-control" 
              value={formData.title}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Start Date</label>
            <input 
              type="date" 
              name="start_date" 
              className="form-control" 
              value={formData.start_date}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="mb-3">
            <label className="form-label">End Date</label>
            <input 
              type="date" 
              name="end_date" 
              className="form-control" 
              value={formData.end_date}
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="mb-4">
            <label className="form-label">Status</label>
            <select 
              name="status" 
              className="form-select" 
              value={formData.status}
              onChange={handleChange}
            >
              <option value="inactive">Inactive</option>
              <option value="active">Active</option>
            </select>
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : 'Save'}
            </button>
            <Link to="/admin/elections" className="btn btn-light">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddElection;
