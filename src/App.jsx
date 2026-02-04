import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import DashboardPage from './pages/DashboardPage';
import DriverProfile from './pages/DriverProfile';
import VehicleProfile from './pages/VehicleProfile';
import FuelPrices from './pages/FuelPrices';
import RouteAssessment from './pages/RouteAssessment';
import ProtectedRoute from './components/ProtectedRoute';

import OTPVerification from './pages/OTPVerification';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/otp-verification" element={<OTPVerification />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/driver-profile" element={<DriverProfile />} />
          <Route path="/vehicle-profile" element={<VehicleProfile />} />
          <Route path="/fuel-prices" element={<FuelPrices />} />
          <Route path="/route-assignments" element={<RouteAssessment />} />
        </Route>
        {/* Add other routes here */}
        <Route path="/login" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;

