import React from 'react';
import Sidebar from './Sidebar';
import '../App.css';

const AppLayout = ({ children }) => {
  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        {children}
      </div>
    </div>
  );
};

export default AppLayout;
