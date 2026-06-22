import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const AdminSidebar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <aside className="sidebar">
      <div className="text-white text-center mb-4">
        <h4 className="fw-bold mb-0">Admin Panel</h4>
      </div>
      
      <nav className="d-flex flex-column gap-1">
        <NavLink to="/admin" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          🏠 Dashboard
        </NavLink>
        <NavLink to="/admin/elections/add" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          ➕ Add Election
        </NavLink>
        <NavLink to="/admin/candidates/add" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          👤 Add Candidate
        </NavLink>
        <NavLink to="/admin/elections" end className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          📋 View All Elections
        </NavLink>
        <NavLink to="/admin/results" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          📊 View Results
        </NavLink>
        <NavLink to="/admin/voters" className={({isActive}) => `nav-link ${isActive ? 'active' : ''}`}>
          👥 View Voters
        </NavLink>
        
        <button 
          onClick={handleLogout} 
          className="nav-link text-danger mt-2 border-0 bg-transparent text-start w-100"
        >
          🚪 Logout
        </button>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
