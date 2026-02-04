import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ title }) => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="navbar">
      <h1 style={{fontWeight:"bolder", fontSize:"30px"}}>{title}</h1>
      <div className="user-info">
        <span>{user?.name} ({user?.email})</span>
        <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>
    </div>
  );
};

export default Navbar;
