import React, { useState, useEffect } from 'react';
import AppLayout from '../components/AppLayout';
import Navbar from '../components/Navbar';
import AssignVehicleModal from '../components/AssignVehicleModal';
import { getAllUsers, assignVehicle } from '../services/api';

const DriverProfile = () => {
  const [assignModalDriver, setAssignModalDriver] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchDrivers = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getAllUsers();
      setDrivers(response.data);
    } catch (err) {
      setError(err.message || 'Failed to fetch drivers');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleAssignConfirm = async (userId, vehicleId) => {
    setAssignModalDriver(null);
    try {
      await assignVehicle(userId, vehicleId);
      alert('Vehicle assigned successfully');
      fetchDrivers();
    } catch (err) {
      alert(err?.message || 'Failed to assign vehicle');
    }
  };

  return (
    <AppLayout>
      <Navbar title="Driver Profiles" />
      <div className="driver-profile-page">
        {error && <p className="error-message">{error}</p>}
        <div className="table-container">
          {loading ? (
            <p>Loading...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Last Name</th>
                  <th>Email</th>
                  <th>Phone Number</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {drivers.map((driver) => (
                  <tr key={driver._id}>
                    <td>{driver.firstName}</td>
                    <td>{driver.lastName}</td>
                    <td>{driver.email}</td>
                    <td>{driver.phNumber}</td>
                    <td>{new Date(driver.createdAt).toLocaleDateString()}</td>
                    <td className="action-buttons">
                      <button
                        type="button"
                        className="assign-btn"
                        onClick={() => setAssignModalDriver(driver)}
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {assignModalDriver && (
          <AssignVehicleModal
            driver={assignModalDriver}
            closeModal={() => setAssignModalDriver(null)}
            onAssign={handleAssignConfirm}
          />
        )}
      </div>
    </AppLayout>
  );
};

export default DriverProfile;
