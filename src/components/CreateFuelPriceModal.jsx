import React, { useState } from 'react';
import { createFuelPrice } from '../services/api'; // Assuming you have this API function

const CreateFuelPriceModal = ({ isOpen, onClose, onFuelCreated }) => {
  const [name, setName] = useState('');
  const [fuelPrice, setFuelPrice] = useState('');
  const [color, setColor] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const newFuel = { name, fuelPrice, color };
      await createFuelPrice(newFuel);
      onFuelCreated(); // Callback to refresh the list
      onClose(); // Close the modal
    } catch (err) {
      setError(err.message || 'Failed to create fuel price.');
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Create New Fuel Price</h2>
        {error && <p className="error-message">{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Fuel Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="fuelPrice">Fuel Price:</label>
            <input
              type="number"
              id="fuelPrice"
              value={fuelPrice}
              onChange={(e) => setFuelPrice(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="color">Color:</label>
            <input
              type="text"
              id="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" className="create-btn">Create</button>
            <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateFuelPriceModal;
