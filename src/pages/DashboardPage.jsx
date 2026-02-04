import React from 'react';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import AppLayout from '../components/AppLayout';

const DashboardPage = () => {
  return (
    <AppLayout>
      <Navbar title="Dashboard" />
      <Dashboard />
    </AppLayout>
  );
};

export default DashboardPage;
