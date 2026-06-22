import React from 'react';
import AdminSidebar from '../components/AdminSidebar';

const AdminLayout = ({ children }) => {
  return (
    <div className="container-fluid p-0">
      <div className="row g-0">
        <div className="col-md-3 col-lg-2">
          <AdminSidebar />
        </div>
        <main className="col-md-9 col-lg-10 p-4 min-vh-100 bg-light">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
