import React, { useEffect, useState } from 'react';
import { FaUsers } from 'react-icons/fa';
import { getAllUsers } from '../services/api';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await getAllUsers();
        // Assuming the actual user data is in response.data
        if (response && response.data) {
          setUsers(response.data);
        } else {
          setUsers([]);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className="user-list-section">
        <h3><FaUsers /> Total Signups</h3>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="user-list-section">
        <h3><FaUsers /> Total Signups</h3>
        <p className="error-message">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="user-list-section">
      <h3><FaUsers /> Total Signups</h3>
      {users.length > 0 ? (
        users.map((user) => (
          <div key={user._id} className="user-item">
            <h4>{`${user.firstName} ${user.lastName}`}</h4>
            <div className="user-contact-details">
              <div className="contact-column">
                <strong>Date of Joining:</strong>
                <span>{new Date(user.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="contact-column">
                <strong>Email Address:</strong>
                <span>{user.email}</span>
              </div>
              <div className="contact-column">
                <strong>Phone Number:</strong>
                <span>{user.phNumber}</span>
              </div>
            </div>
          </div>
        ))
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
};

export default UserList;

