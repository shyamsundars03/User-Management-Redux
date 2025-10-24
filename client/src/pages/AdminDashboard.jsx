import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="container">
      <section className="heading">
        <h1>Admin Dashboard</h1>
        <p>Welcome to the administration panel</p>
      </section>
      <div className="grid">
        <div className="grid-item">
          <h3>User Management</h3>
          <p>Manage all users in the system - view, edit, and block users</p>




          <Link to="/admin/users" className="btn btn-primary"> Manage Users </Link>
            
          
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;