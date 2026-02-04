import React, { useState, useEffect } from 'react';
import { getAllUsers } from '../services/api';

const getUserName = (u) => {
  if (!u) return '';
  const first = u.firstName || '';
  const last = u.lastName || '';
  return `${first} ${last}`.trim() || u.email || u._id;
};

const AssignRideModal = ({ ride, closeModal, onAssign }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getAllUsers()
      .then((res) => setUsers(res?.data ?? []))
      .catch((err) => setError(err?.message || 'Failed to load users'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectUser = (user) => {
    onAssign?.(ride?._id, user._id);
    closeModal();
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="modal-content modal-content-assign">
        <h2>Assign Ride</h2>
        <p className="assign-ride-info">
          {ride?.startLocation?.name} → {ride?.endLocation?.name}
        </p>
        <p className="assign-ride-hint">Select a user to assign this ride:</p>
        {loading && <p>Loading users…</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && users.length === 0 && <p>No users found.</p>}
        {!loading && !error && users.length > 0 && (
          <ul className="assign-user-list">
            {users.map((user) => (
              <li
                key={user._id}
                className="assign-user-item"
                onClick={() => handleSelectUser(user)}
              >
                <span className="assign-user-name">{getUserName(user)}</span>
                <span className="assign-user-id">ID: {user._id}</span>
              </li>
            ))}
          </ul>
        )}
        <div className="form-actions" style={{ marginTop: '16px' }}>
          <button type="button" onClick={closeModal} className="cancel-btn">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignRideModal;
