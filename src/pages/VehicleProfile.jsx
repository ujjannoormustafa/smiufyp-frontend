import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';
import AppLayout from '../components/AppLayout';
import Navbar from '../components/Navbar';
import CreateVehicleModal from '../components/CreateVehicleModal';
import { getAllVehicles } from '../services/api';

const VehicleProfile = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        const response = await getAllVehicles();
        setVehicles(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  // The createVehicle function will need to be updated to make an API call
  // For now, we will keep it as a placeholder or remove if not immediately implementing creation
  const createVehicle = (newVehicle) => {
    // This will eventually call an API to create a new vehicle and then refetch the list
    // For now, just close the modal
    closeModal();
  };

  return (
    <AppLayout>
      <Navbar title="Vehicle Profiles" />
      <div className="vehicle-profile-page">
        <div className="page-header">
          <button className="create-profile-btn" onClick={openModal}>
            <FaPlus /> <span>Create New Vehicle</span>
          </button>
        </div>
        <div className="table-container">
          {isLoading && <p>Loading vehicles...</p>}
          {error && <p className="error-message">Error: {error}</p>}
          {!isLoading && !error && vehicles.length === 0 && (
            <p>No vehicles found.</p>
          )}
          {!isLoading && !error && vehicles.length > 0 && (
            <table>
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Make</th>
                  <th>Model</th>
                  <th>Identity Number</th>
                  <th>Fuel Type</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map((vehicle) => (
                  <tr key={vehicle._id}>
                    <td>{vehicle.vehicleYear}</td>
                    <td>{vehicle.vehicleMake}</td>
                    <td>{vehicle.vehicleModel}</td>
                    <td>{vehicle.vehicleIdentificaionNumber}</td>
                    <td>{vehicle.fuelType}</td>
                    <td className="action-buttons">
                      <button className="edit-btn"><FaEdit /></button>
                      <button className="delete-btn"><FaTrash /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
        {isModalOpen && <CreateVehicleModal closeModal={closeModal} createVehicle={createVehicle} />}
      </div>
    </AppLayout>
  );
};

export default VehicleProfile;

