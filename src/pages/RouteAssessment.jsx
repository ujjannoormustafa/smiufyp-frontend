import React, { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaRoute, FaGasPump, FaClock, FaPlus } from 'react-icons/fa';
import AppLayout from '../components/AppLayout';
import Navbar from '../components/Navbar';
import CreateRideModal from '../components/CreateRideModal';
import AssignRideModal from '../components/AssignRideModal';
import { getAllRides, getAllVehicles, assignRide } from '../services/api';

const getVehicleLabel = (v) => {
  if (!v) return '';
  const make = v.vehicleMake || '';
  const model = v.vehicleModel || '';
  const year = v.vehicleYear ? ` (${v.vehicleYear})` : '';
  return `${make} ${model}${year}`.trim() || v.vehicleIdentificaionNumber || v._id;
};

const ROUTE_DATA = {
  vehicleId: '69766f4b6cde16b072d44bed',
  startLocation: {
    type: 'Point',
    coordinates: [24.8532, 67.0167],
    name: 'North Karachi',
  },
  endLocation: {
    type: 'Point',
    coordinates: [24.8846, 67.1291],
    name: 'F.B Area Karachi',
  },
  routeNo: '1',
  distance: '23',
  fuelConsumption: '2.7',
  petrolPrice: '6.23',
  status: 'pending',
  startTime: '09:00 AM',
};

const RouteAssessment = () => {
  const [isRideModalOpen, setRideModalOpen] = useState(false);
  const [assignModalRide, setAssignModalRide] = useState(null);
  const [rides, setRides] = useState([]);
  const [ridesLoading, setRidesLoading] = useState(true);
  const [ridesError, setRidesError] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const { startLocation, endLocation, distance, fuelConsumption, petrolPrice } = ROUTE_DATA;

  const vehicleNameById = React.useMemo(() => {
    const map = {};
    vehicles.forEach((v) => {
      map[v._id] = getVehicleLabel(v);
    });
    return map;
  }, [vehicles]);

  const fetchRides = () => {
    setRidesLoading(true);
    setRidesError(null);
    getAllRides('pending')
      .then((res) => {
        setRides(res?.data ?? []);
      })
      .catch((err) => {
        setRidesError(err?.message || 'Failed to load rides');
      })
      .finally(() => {
        setRidesLoading(false);
      });
  };

  useEffect(() => {
    fetchRides();
  }, []);

  useEffect(() => {
    getAllVehicles()
      .then((res) => setVehicles(res?.data ?? []))
      .catch(() => setVehicles([]));
  }, []);

  const handleCreateRide = () => {
    fetchRides();
  };

  const handleAssignRide = (ride) => {
    setAssignModalRide(ride);
  };

  const handleAssignConfirm = async (rideId, userId) => {
    setAssignModalRide(null);
    try {
      await assignRide(rideId, userId);
      alert('Ride assigned successfully');
      fetchRides();
    } catch (err) {
      alert(err?.message || 'Failed to assign ride');
    }
  };

  // Estimated fuel cost: (distance/100) * fuelConsumption * petrolPrice (if consumption is L/100km)
  const estimatedFuelCost = (
    (parseFloat(distance) / 100) *
    parseFloat(fuelConsumption) *
    parseFloat(petrolPrice)
  ).toFixed(2);

  return (
    <AppLayout>
      <Navbar title="Route Assessment" />
      <div className="route-assessment-page">
        <div className="page-header">
          <button type="button" className="create-profile-btn" onClick={() => setRideModalOpen(true)}>
            <FaPlus /> <span>Create a Ride</span>
          </button>
        </div>
        <div className="route-assessment-grid">
          {/* Route info card */}
          <div className="route-card route-info-card">
            <h3><FaRoute /> Route Details</h3>
            <div className="route-detail-row">
              <span className="label">Route No</span>
              <span className="value">{ROUTE_DATA.routeNo}</span>
            </div>
            <div className="route-detail-row">
              <span className="label">Vehicle ID</span>
              <span className="value value-mono">{ROUTE_DATA.vehicleId}</span>
            </div>
            <div className="route-detail-row">
              <span className="label">Status</span>
              <span className={`status-badge status-${ROUTE_DATA.status}`}>{ROUTE_DATA.status}</span>
            </div>
            <div className="route-detail-row">
              <span className="label"><FaClock /> Start Time</span>
              <span className="value">{ROUTE_DATA.startTime}</span>
            </div>
          </div>

          {/* Locations card */}
          <div className="route-card locations-card">
            <h3><FaMapMarkerAlt /> Locations</h3>
            <div className="location-block">
              <div className="location-label">Start</div>
              <div className="location-name">{startLocation.name}</div>
              <div className="location-coords">
                {startLocation.coordinates[0]}, {startLocation.coordinates[1]}
              </div>
            </div>
            <div className="route-arrow">→</div>
            <div className="location-block">
              <div className="location-label">End</div>
              <div className="location-name">{endLocation.name}</div>
              <div className="location-coords">
                {endLocation.coordinates[0]}, {endLocation.coordinates[1]}
              </div>
            </div>
          </div>

          {/* Fuel & trip card */}
          <div className="route-card fuel-card">
            <h3><FaGasPump /> Trip & Fuel</h3>
            <div className="route-detail-row">
              <span className="label">Distance</span>
              <span className="value">{distance} km</span>
            </div>
            <div className="route-detail-row">
              <span className="label">Fuel Consumption</span>
              <span className="value">{fuelConsumption} L/100km</span>
            </div>
            <div className="route-detail-row">
              <span className="label">Petrol Price</span>
              <span className="value">Rs. {petrolPrice}/L</span>
            </div>
            <div className="route-detail-row highlight">
              <span className="label">Est. Fuel Cost</span>
              <span className="value">Rs. {estimatedFuelCost}</span>
            </div>
          </div>
        </div>

        <div className="rides-table-section">
          <h3>Rides</h3>
          <div className="table-container">
            {ridesLoading && <p>Loading rides…</p>}
            {ridesError && <p className="error-message">{ridesError}</p>}
            {!ridesLoading && !ridesError && rides.length === 0 && (
              <p>No pending rides.</p>
            )}
            {!ridesLoading && !ridesError && rides.length > 0 && (
              <table>
                <thead>
                  <tr>
                    <th>Start</th>
                    <th>End</th>
                    <th>Vehicle</th>
                    <th>Distance</th>
                    <th>Fuel Consumption</th>
                    <th>Total Price</th>
                    <th>Status</th>
                    <th>Start Time</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rides.map((ride) => {
                    const dist = parseFloat(ride.distance) || 0;
                    const fuelCons = parseFloat(ride.fuelConsumption) || 0;
                    const pricePerL = parseFloat(ride.petrolPrice) || 0;
                    const totalPrice = ((dist / 100) * fuelCons * pricePerL).toFixed(2);
                    return (
                      <tr key={ride._id}>
                        <td>{ride.startLocation?.name || '—'}</td>
                        <td>{ride.endLocation?.name || '—'}</td>
                        <td>{vehicleNameById[ride.vehicleId] || ride.vehicleId || '—'}</td>
                        <td>{ride.distance != null ? `${ride.distance} km` : '—'}</td>
                        <td>{ride.fuelConsumption != null ? ride.fuelConsumption : '—'}</td>
                        <td>Rs. {totalPrice}</td>
                        <td>
                          <span className={`status-badge status-${ride.status || 'pending'}`}>
                            {ride.status || 'pending'}
                          </span>
                        </td>
                        <td>{ride.startTime || '—'}</td>
                        <td className="action-buttons">
                          {ride.assignedTo ? (
                            <span className="assigned-badge">Assigned</span>
                          ) : (
                            <button
                              type="button"
                              className="assign-btn"
                              onClick={() => handleAssignRide(ride)}
                            >
                              Assign
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {isRideModalOpen && (
          <CreateRideModal
            closeModal={() => setRideModalOpen(false)}
            onCreateRide={handleCreateRide}
          />
        )}
        {assignModalRide && (
          <AssignRideModal
            ride={assignModalRide}
            closeModal={() => setAssignModalRide(null)}
            onAssign={handleAssignConfirm}
          />
        )}
      </div>
    </AppLayout>
  );
};

export default RouteAssessment;
