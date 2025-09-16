import React from 'react';

const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="container dashboard">
      <h1>Welcome to Dashboard!</h1>
      <div className="user-info">
        <h3>User Information</h3>
        <p><strong>Username:</strong> {user.username}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>User ID:</strong> {user.id}</p>
      </div>
      <button className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  );
};

export default Dashboard;
