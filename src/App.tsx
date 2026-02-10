import { useState } from 'react';
import LandingPage from './components/LandingPage';
import DonorDashboard from './components/DonorDashboard';
import NGODashboard from './components/NGODashboard';
import FoodListings from './components/FoodListings';
import Analytics from './components/Analytics';

type Page = 'landing' | 'donor' | 'ngo' | 'listings' | 'analytics';
type UserType = 'donor' | 'ngo' | null;

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userType, setUserType] = useState<UserType>(null);

  const handleLogin = (type: 'donor' | 'ngo') => {
    setUserType(type);
    setCurrentPage(type === 'donor' ? 'donor' : 'ngo');
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentPage('landing');
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {currentPage === 'landing' && (
        <LandingPage onLogin={handleLogin} onNavigate={navigateTo} />
      )}
      {currentPage === 'donor' && userType === 'donor' && (
        <DonorDashboard onNavigate={navigateTo} onLogout={handleLogout} />
      )}
      {currentPage === 'ngo' && userType === 'ngo' && (
        <NGODashboard onNavigate={navigateTo} onLogout={handleLogout} />
      )}
      {currentPage === 'listings' && (
        <FoodListings onNavigate={navigateTo} onLogout={handleLogout} userType={userType} />
      )}
      {currentPage === 'analytics' && (
        <Analytics onNavigate={navigateTo} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;
