import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="bg-gradient-blue text-center d-flex flex-column min-vh-100">
      <div className="container mt-5 flex-grow-1">
        
        <div className="mb-2 d-flex align-items-center justify-content-center gap-3">
          <img src="/src/assets/logo.png" alt="Logo" height="60" onError={(e) => e.target.style.display='none'} />
          <h1 className="text-white fw-bold mb-0">BD Online Voting System</h1>
        </div>
        <p className="text-light mb-5">Secure • Reliable • Transparent</p>

        <div className="row justify-content-center g-4">
          <div className="col-md-4">
            <div className="custom-card p-4">
              <h4>🗳️ Voter Login</h4>
              <p className="mb-3 text-muted">Log in to cast your vote.</p>
              <Link to="/voter/login" className="btn btn-primary w-100 btn-round py-2">
                Voter Login
              </Link>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="custom-card p-4">
              <h4>📝 Voter Registration</h4>
              <p className="mb-3 text-muted">Create a new voter account.</p>
              <Link to="/voter/register" className="btn btn-success w-100 btn-round py-2">
                Register
              </Link>
            </div>
          </div>
          
          <div className="col-md-4">
            <div className="custom-card p-4">
              <h4>🔑 Admin Login</h4>
              <p className="mb-3 text-muted">Manage elections & results.</p>
              <Link to="/admin/login" className="btn btn-warning w-100 btn-round py-2">
                Admin Panel
              </Link>
            </div>
          </div>
        </div>
      </div>

      <footer className="text-white py-4 mt-auto">
        © {new Date().getFullYear()} BD Online Voting System
      </footer>
    </div>
  );
};

export default HomePage;
