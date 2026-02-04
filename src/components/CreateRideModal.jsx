import React, { useState, useEffect, useRef } from 'react';
import { getAllVehicles, createRide } from '../services/api';

const GOOGLE_SCRIPT_URL = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyBoECjGItMS3OhPGQBCO93If6gQwkD9pqY&libraries=places';

// Haversine formula: distance in km between two lat/lng points
function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return (R * c).toFixed(2);
}

function loadGoogleMapsScript() {
  return new Promise((resolve) => {
    if (window.google?.maps?.places) {
      resolve();
      return;
    }
    const existing = document.querySelector(`script[src^="${GOOGLE_SCRIPT_URL.split('?')[0]}"]`);
    if (existing) {
      if (window.google?.maps?.places) resolve();
      else existing.addEventListener('load', () => resolve());
      return;
    }
    const script = document.createElement('script');
    script.src = GOOGLE_SCRIPT_URL;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    document.head.appendChild(script);
  });
}

const DEFAULT_FUEL_PRICE = '6.23'; // static fallback when vehicle has no fuelType.fuelPrice

const getVehicleLabel = (v) => {
  if (!v) return '';
  const make = v.vehicleMake || '';
  const model = v.vehicleModel || '';
  const year = v.vehicleYear ? ` (${v.vehicleYear})` : '';
  return `${make} ${model}${year}`.trim() || v.vehicleIdentificaionNumber || v._id;
};

const getFuelPriceFromVehicle = (vehicle) => {
  const price = vehicle?.fuelType?.fuelPrice;
  return price != null && price !== '' ? String(price) : DEFAULT_FUEL_PRICE;
};

const CreateRideModal = ({ closeModal, onCreateRide }) => {
  const startInputRef = useRef(null);
  const endInputRef = useRef(null);
  const autocompleteStartRef = useRef(null);
  const autocompleteEndRef = useRef(null);

  const [vehicles, setVehicles] = useState([]);
  const [vehiclesLoading, setVehiclesLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState(null);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const [formData, setFormData] = useState({
    vehicleId: '',
    fuelTypeId: '',
    startLocation: { type: 'Point', coordinates: [24.8532, 67.0167], name: 'North Karachi' },
    endLocation: { type: 'Point', coordinates: [24.8846, 67.1291], name: 'F.B Area Karachi' },
    routeNo: '1',
    distance: '23',
    fuelConsumption: '2.7',
    petrolPrice: DEFAULT_FUEL_PRICE,
    status: 'pending',
    startTime: '09:00',
  });

  useEffect(() => {
    let mounted = true;
    getAllVehicles()
      .then((res) => {
        if (!mounted || !res?.data?.length) return;
        setVehicles(res.data);
        const first = res.data[0];
        setFormData((prev) => {
          if (prev.vehicleId) return prev;
          if (!first) return prev;
          return {
            ...prev,
            vehicleId: first._id,
            fuelTypeId: first.fuelType?._id || '',
            fuelConsumption: String(first.fuelAvg ?? prev.fuelConsumption),
            petrolPrice: getFuelPriceFromVehicle(first),
          };
        });
      })
      .catch((err) => {
        if (mounted) setVehiclesError(err?.message || 'Failed to load vehicles');
      })
      .finally(() => {
        if (mounted) setVehiclesLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const onVehicleChange = (e) => {
    const id = e.target.value;
    const vehicle = vehicles.find((v) => v._id === id);
    if (!vehicle) {
      setFormData((prev) => ({ ...prev, vehicleId: id, fuelTypeId: '' }));
      return;
    }
    setFormData((prev) => ({
      ...prev,
      vehicleId: vehicle._id,
      fuelTypeId: vehicle.fuelType?._id || '',
      fuelConsumption: String(vehicle.fuelAvg ?? prev.fuelConsumption),
      petrolPrice: getFuelPriceFromVehicle(vehicle),
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    let mounted = true;
    loadGoogleMapsScript().then(() => {
      if (!mounted || !window.google?.maps?.places) return;
      if (startInputRef.current && !autocompleteStartRef.current) {
        autocompleteStartRef.current = new window.google.maps.places.Autocomplete(
          startInputRef.current,
          { types: ['establishment', 'geocode'] }
        );
        autocompleteStartRef.current.addListener('place_changed', () => {
          const place = autocompleteStartRef.current.getPlace();
          if (place.geometry?.location) {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const name = place.name || place.formatted_address || '';
            setFormData((prev) => {
              const endCoords = prev.endLocation?.coordinates;
              const next = { ...prev, startLocation: { type: 'Point', coordinates: [lat, lng], name } };
              if (endCoords?.[0] != null && endCoords?.[1] != null) {
                next.distance = getDistanceFromLatLonInKm(lat, lng, endCoords[0], endCoords[1]);
              }
              return next;
            });
          }
        });
      }
      if (endInputRef.current && !autocompleteEndRef.current) {
        autocompleteEndRef.current = new window.google.maps.places.Autocomplete(
          endInputRef.current,
          { types: ['establishment', 'geocode'] }
        );
        autocompleteEndRef.current.addListener('place_changed', () => {
          const place = autocompleteEndRef.current.getPlace();
          if (place.geometry?.location) {
            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const name = place.name || place.formatted_address || '';
            setFormData((prev) => {
              const startCoords = prev.startLocation?.coordinates;
              const next = { ...prev, endLocation: { type: 'Point', coordinates: [lat, lng], name } };
              if (startCoords?.[0] != null && startCoords?.[1] != null) {
                next.distance = getDistanceFromLatLonInKm(startCoords[0], startCoords[1], lat, lng);
              }
              return next;
            });
          }
        });
      }
    });
    return () => { mounted = false; };
  }, []);

  const formatTimeForDisplay = (timeStr) => {
    if (!timeStr) return '';
    const [h, m] = timeStr.split(':');
    const hh = parseInt(h, 10);
    const ampm = hh >= 12 ? 'PM' : 'AM';
    const h12 = hh % 12 || 12;
    return `${h12}:${m || '00'} ${ampm}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    const payload = {
      vehicleId: formData.vehicleId,
      startLocation: {
        type: 'Point',
        coordinates: formData.startLocation.coordinates,
        name: formData.startLocation.name || startInputRef.current?.value || 'Start',
      },
      endLocation: {
        type: 'Point',
        coordinates: formData.endLocation.coordinates,
        name: formData.endLocation.name || endInputRef.current?.value || 'End',
      },
      routeNo: formData.routeNo,
      distance: String(formData.distance),
      fuelConsumption: String(formData.fuelConsumption),
      petrolPrice: String(formData.petrolPrice),
      status: formData.status,
      startTime: formatTimeForDisplay(formData.startTime),
    };
    setSubmitLoading(true);
    try {
      await createRide(payload);
      alert('Created successfully');
      onCreateRide?.(payload);
      closeModal();
    } catch (err) {
      setSubmitError(err?.message || 'Failed to create ride');
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div className="modal-content modal-content-ride">
        <h2>Create a Ride</h2>
        <form onSubmit={handleSubmit} className="create-ride-form">
          <div className="form-row">
            <div className="form-group">
              <label>Vehicle</label>
              <select
                name="vehicleId"
                value={formData.vehicleId}
                onChange={onVehicleChange}
                required
                disabled={vehiclesLoading}
              >
                <option value="">{vehiclesLoading ? 'Loading vehicles…' : 'Select vehicle'}</option>
                {vehicles.map((v) => (
                  <option key={v._id} value={v._id}>
                    {getVehicleLabel(v)}
                  </option>
                ))}
              </select>
              {vehiclesError && <span className="input-hint error">{vehiclesError}</span>}
              {formData.vehicleId && (
                <span className="input-hint">
                  Vehicle ID: {formData.vehicleId}
                  {formData.fuelTypeId && ` · Fuel type ID: ${formData.fuelTypeId}`}
                </span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Start Location (search with Google Maps)</label>
            <input
              ref={startInputRef}
              type="text"
              placeholder="e.g. North Karachi"
              value={formData.startLocation.name}
              onChange={(e) => setFormData((p) => ({ ...p, startLocation: { ...p.startLocation, name: e.target.value } }))}
            />
            <span className="input-hint">
              Coords: [{formData.startLocation.coordinates[0]}, {formData.startLocation.coordinates[1]}]
            </span>
          </div>

          <div className="form-group">
            <label>End Location (search with Google Maps)</label>
            <input
              ref={endInputRef}
              type="text"
              placeholder="e.g. F.B Area Karachi"
              value={formData.endLocation.name}
              onChange={(e) => setFormData((p) => ({ ...p, endLocation: { ...p.endLocation, name: e.target.value } }))}
            />
            <span className="input-hint">
              Coords: [{formData.endLocation.coordinates[0]}, {formData.endLocation.coordinates[1]}]
            </span>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Start Time</label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {submitError && <p className="error-message">{submitError}</p>}
          <div className="form-actions">
            <button type="button" onClick={closeModal} className="cancel-btn" disabled={submitLoading}>
              Cancel
            </button>
            <button type="submit" className="create-btn" disabled={submitLoading}>
              {submitLoading ? 'Creating…' : 'Create Ride'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateRideModal;
