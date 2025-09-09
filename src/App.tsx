import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AgencyDescription from './components/AgencyDescription';
import ServiceCardsSection from './components/ServiceCardsSection';
import ContactCTA from './components/ContactCTA';
import MarketingPage from './components/MarketingPage';
import TechnologyPage from './components/TechnologyPage';
import DesignPage from './components/DesignPage';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderContent = () => {
    switch (currentView) {
      case 'marketing':
        return <MarketingPage />;
      case 'technology':
        return <TechnologyPage />;
      case 'design':
        return <DesignPage />;
      case 'about':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">About Us</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">We are super-efficient yet humble to serve you!</p>
            </div>
          </div>
        );
      case 'team':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">Team</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">We are proud of our experienced and accomplished team!</p>
            </div>
          </div>
        );
      case 'career':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">Career</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">Can you offer such experience?</p>
            </div>
          </div>
        );
      case 'work':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">Work</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">Our portfolio of amazing projects.</p>
            </div>
          </div>
        );
      case 'clients':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">Clients</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">Trusted by industry leaders worldwide.</p>
            </div>
          </div>
        );
      case 'knowledge':
        return (
          <div className="min-h-screen bg-white dark:bg-gray-900 pt-20 px-6 flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-black dark:text-white mb-4">Knowledge</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">Insights and expertise shared.</p>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Hero />
            <AgencyDescription />
            <ServiceCardsSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />
      {renderContent()}
      <ContactCTA />
    </div>
  );
}

export default App;