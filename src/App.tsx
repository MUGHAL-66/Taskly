import React, { useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { Dashboard } from './components/Dashboard';
import { Toaster } from './components/ui/sonner';

type AppView = 'landing' | 'dashboard';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('landing');

  const handleGetStarted = () => {
    setCurrentView('dashboard');
  };

  const handleSeeDemo = () => {
    setCurrentView('dashboard');
  };

  const handleBackToLanding = () => {
    setCurrentView('landing');
  };

  return (
    <div className="min-h-screen">
      {currentView === 'landing' ? (
        <LandingPage 
          onGetStarted={handleGetStarted}
          onSeeDemo={handleSeeDemo}
        />
      ) : (
        <Dashboard onBack={handleBackToLanding} />
      )}
      <Toaster />
    </div>
  );
}