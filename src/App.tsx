import React, { useState } from 'react';
import { AppState, initialAppState, Page } from './types';
import Layout from './components/Layout';
import LandingPage from './components/LandingPage';
import VehicleDetails from './components/VehicleDetails';
import DriverDetails from './components/DriverDetails';
import ComparePlans from './components/ComparePlans';
import Dashboard from './components/Dashboard';

function App() {
  const [state, setState] = useState<AppState>(initialAppState);

  const handleNavigate = (page: Page) => {
    setState(prev => ({ ...prev, currentPage: page }));
    window.scrollTo(0, 0);
  };

  const updateVehicle = (vehicleData: Partial<AppState['vehicle']>) => {
    setState(prev => ({
      ...prev,
      vehicle: { ...prev.vehicle, ...vehicleData }
    }));
  };

  const updateUser = (userData: Partial<AppState['user']>) => {
    setState(prev => ({
      ...prev,
      user: { ...prev.user, ...userData }
    }));
  };

  const selectPlan = (plan: string) => {
    setState(prev => ({
      ...prev,
      selectedPlan: plan,
      currentPage: 'dashboard'
    }));
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (state.currentPage) {
      case 'landing':
        return <LandingPage onStart={() => handleNavigate('vehicle-details')} />;
      case 'vehicle-details':
        return (
          <VehicleDetails 
            data={state.vehicle} 
            onUpdate={updateVehicle} 
            onNext={() => handleNavigate('driver-details')} 
          />
        );
      case 'driver-details':
        return (
          <DriverDetails 
            data={state.user} 
            onUpdate={updateUser} 
            onNext={() => handleNavigate('compare-plans')} 
            onBack={() => handleNavigate('vehicle-details')}
          />
        );
      case 'compare-plans':
        return (
          <ComparePlans 
            onSelect={selectPlan} 
            onBack={() => handleNavigate('driver-details')} 
          />
        );
      case 'dashboard':
        return <Dashboard state={state} />;
      default:
        return <LandingPage onStart={() => handleNavigate('vehicle-details')} />;
    }
  };

  return (
    <Layout currentPage={state.currentPage} onNavigate={handleNavigate}>
      {renderPage()}
    </Layout>
  );
}

export default App;
