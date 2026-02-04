import React, { useState, useEffect } from 'react';
import { getAllVehicles } from '../services/api';

const getVehicleLabel = (v) => {
  if (!v) return '';
  const make = v.vehicleMake || '';
  const model = v.vehicleModel || '';
  const year = v.vehicleYear ? ` (${v.vehicleYear})` : '';
  return `${make} ${model}${year}`.trim() || v.vehicleIdentificaionNumber || v._id;
};

const AssignVehicleModal = ({ driver, closeModal, onAssign }) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getAllVehicles()
      .then((res) => setVehicles(res?.data ?? []))
      .catch((err) => setError(err?.message || 'Failed to load vehicles'))
      .finally(() => setLoading(false));
  }, []);

  const handleSelectVehicle = (vehicle) => {
    onAssign?.(driver?._id, vehicle._id);
    closeModal();
  };

  const driverName = driver
    ? `${driver.firstName || ''} ${driver.lastName || ''}`.trim() || driver.email || driver._id
    : '';

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="modal-content modal-content-assign">
        <h2>Assign Vehicle</h2>
        <p className="assign-ride-info">Driver: {driverName}</p>
        <p className="assign-ride-hint">Select a vehicle to assign:</p>
        {loading && <p>Loading vehicles…</p>}
        {error && <p className="error-message">{error}</p>}
        {!loading && !error && vehicles.length === 0 && <p>No vehicles found.</p>}
        {!loading && !error && vehicles.length > 0 && (
          <ul className="assign-user-list">
            {vehicles.map((vehicle) => (
              <li
                key={vehicle._id}
                className="assign-user-item"
                onClick={() => handleSelectVehicle(vehicle)}
              >
                <span className="assign-user-name">{getVehicleLabel(vehicle)}</span>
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

export default AssignVehicleModal;
