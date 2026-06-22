import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './context/AuthContext';

// Pages
import HomePage from './pages/HomePage';
import VoterLogin from './pages/VoterLogin';
import VoterRegister from './pages/VoterRegister';
import AdminLogin from './pages/AdminLogin';

import VoterDashboard from './pages/VoterDashboard';

import AdminLayout from './layouts/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AddElection from './pages/AddElection';
import EditElection from './pages/EditElection';
import ViewElections from './pages/ViewElections';

import AddCandidate from './pages/AddCandidate';
import ViewCandidates from './pages/ViewCandidates';
import ViewVoters from './pages/ViewVoters';
import ViewResults from './pages/ViewResults';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/voter/login" element={<VoterLogin />} />
          <Route path="/voter/register" element={<VoterRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Protected Voter Routes */}
          <Route element={<ProtectedRoute roleRequired="voter" />}>
            <Route path="/voter/dashboard" element={<VoterDashboard />} />
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute roleRequired="admin" />}>
            <Route path="/admin" element={<AdminLayout><Outlet /></AdminLayout>}>
              <Route index element={<AdminDashboard />} />
              <Route path="elections" element={<ViewElections />} />
              <Route path="elections/add" element={<AddElection />} />
              <Route path="elections/edit/:id" element={<EditElection />} />
              
              <Route path="candidates/add" element={<AddCandidate />} />
              <Route path="candidates/:electionId" element={<ViewCandidates />} />
              <Route path="voters" element={<ViewVoters />} />
              <Route path="results" element={<ViewResults />} />
            </Route>
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
