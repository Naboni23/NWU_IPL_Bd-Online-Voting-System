import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api/axios';

const EditElection = () => {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: '',
    start_date: '',
    end_date: '',
    status: 'inactive'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchElection = async () => {
      try {
        const response = await api.get(`/elections/${id}`);
        // Format dates for input[type="date"]
        const data = response.data;
        const start = data.start_date ? new Date(data.start_date).toISOString().split('T')[0] : '';
        const end = data.end_date ? new Date(data.end_date).toISOString().split('T')[0] : '';
        
        setFormData({
          title: data.title,
          start_date: start,
          end_date: end,
          status: data.status
        });
      } catch (err) {
        setError('Failed to fetch election details.');
      } finally {
        setLoading(false);
      }
    };
    fetchElection();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      await api.put(`/elections/${id}`, formData);
      navigate('/admin/elections');
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update election.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h3 className="mb-4">Edit Election</h3>
      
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
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Updating...' : 'Update'}
            </button>
            <Link to="/admin/elections" className="btn btn-light">Cancel</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditElection;
