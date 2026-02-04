import React from 'react';
import { FaTachometerAlt, FaUserAlt, FaCar, FaRoute, FaGasPump } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();
  const { pathname } = location;

  return (
    <div className="sidebar">
      <ul>
        <li className={pathname === '/dashboard' ? 'active' : ''}>
          <Link to="/dashboard"><FaTachometerAlt /><span>Dashboard</span></Link>
        </li>
        <li className={pathname === '/driver-profile' ? 'active' : ''}>
          <Link to="/driver-profile"><FaUserAlt /><span>Driver Profile</span></Link>
        </li>
        <li className={pathname === '/vehicle-profile' ? 'active' : ''}>
          <Link to="/vehicle-profile"><FaCar /><span>Vehicle Profile</span></Link>
        </li>
        <li className={pathname === '/route-assignments' ? 'active' : ''}>
          <Link to="/route-assignments"><FaRoute /><span>Route Assessment</span></Link>
        </li>
        <li className={pathname === '/fuel-prices' ? 'active' : ''}>
          <Link to="/fuel-prices"><FaGasPump /><span>Fuel Prices</span></Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
