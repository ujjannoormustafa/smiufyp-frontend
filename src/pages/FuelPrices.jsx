import React, { useState, useEffect } from 'react';
import AppLayout from '../components/AppLayout';
import Navbar from '../components/Navbar';
import CreateFuelPriceModal from '../components/CreateFuelPriceModal';
import { getFuelPrices, updateFuelPrice } from '../services/api';
import '../App.css'; // For general styling

const FuelPrices = () => {
  const [fuelLocations, setFuelLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchFuelPrices = async () => {
    try {
      const response = await getFuelPrices();
      setFuelLocations(response.data);
    } catch (error) {
      console.error('Error fetching fuel prices:', error);
    }
  };

  useEffect(() => {
    fetchFuelPrices();
  }, []);

  const handleSelectLocation = (location) => {
    setSelectedLocation(location);
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    if (!selectedLocation) return;

    try {
      await updateFuelPrice({
        id: selectedLocation._id,
        name: selectedLocation.name,
        fuelPrice: selectedLocation.fuelPrice,
      });
      fetchFuelPrices(); // Refresh the list
    } catch (error) {
      console.error('Error updating fuel price:', error);
    }
  };

  const handleFuelCreated = () => {
    fetchFuelPrices(); // Refresh the list after creation
  };

  return (
    <AppLayout>
      <Navbar title="Fuel Prices" />
      <div className="fuel-prices-container">
        {/* Master Section: Fuel Locations List */}
        <div className="fuel-locations-list">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Current Fuel Prices</h3>
            <button onClick={() => setIsModalOpen(true)} className="create-btn">Create New Fuel</button>
          </div>
          <ul>
            {fuelLocations.map((location) => (
              <li
                key={location._id}
                onClick={() => handleSelectLocation(location)}
                className={selectedLocation?._id === location._id ? 'active' : ''}
              >
                <h4>{location.name}</h4>
                <p>Price: ${location.fuelPrice}</p>
                <p style={{ color: location.color.toLowerCase() }}>Color: {location.color}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Detail Section: Edit Fuel Price */}
        <div className="fuel-price-detail">
          {selectedLocation ? (
            <>
              <h3>Edit Fuel Price for {selectedLocation.name}</h3>
              <form onSubmit={handleSaveChanges}>
                <div className="form-group">
                  <label htmlFor="name">Name:</label>
                  <input
                    type="text"
                    id="name"
                    value={selectedLocation.name}
                    onChange={(e) => setSelectedLocation({ ...selectedLocation, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="price">Price:</label>
                  <input
                    type="number"
                    id="price"
                    value={selectedLocation.fuelPrice}
                    onChange={(e) => setSelectedLocation({ ...selectedLocation, fuelPrice: parseFloat(e.target.value) })}
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="create-btn">Save Changes</button>
                </div>
              </form>
            </>
          ) : (
            <p>Select a fuel location from the list to view or edit its details.</p>
          )}
        </div>
      </div>
      <CreateFuelPriceModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onFuelCreated={handleFuelCreated}
      />
    </AppLayout>
  );
};

export default FuelPrices;