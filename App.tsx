
import React, { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';
import StylizerPage from './pages/StylizerPage';
import ProfilePage from './pages/ProfilePage'; // Import ProfilePage

const getHashRoute = () => window.location.hash.replace('#', '');

export default function App() {
  const { user } = useAuth();
  const [route, setRoute] = useState(getHashRoute());

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getHashRoute());
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  if (!user) {
    if (route === 'signup') {
      return <SignUpPage />;
    }
    return <SignInPage />;
  }

  // User is logged in, check for specific routes
  if (route === 'profile') {
    return <ProfilePage />;
  }

  // Default logged-in route
  return <StylizerPage />;
}