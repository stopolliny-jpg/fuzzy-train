import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './components/Landing';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Pricing from './components/Pricing';
import Onboarding from './components/Onboarding';
import AnimatedBackground from './components/AnimatedBackground';
import { User, UserRole } from './types';

const App: React.FC = () => {
  const [caktoPaymentLinks, setCaktoPaymentLinks] = useState<{ trimestral?: string; vitalicio?: string } | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasPlan, setHasPlan] = useState<boolean | null>(null);

  const checkPlan = async (userId: string) => {
    try {
      const res = await fetch(`/api/user/plan?userId=${userId}`);
      const data = await res.json();
      setHasPlan(!!(data?.plan || data));
    } catch (e) {
      setHasPlan(false);
    }
  };

  useEffect(() => {
    const fetchCaktoLinks = async () => {
      try {
        const res = await fetch('/api/plans/cakto');
        if (res.ok) {
          const data = await res.json();
          setCaktoPaymentLinks(data);
        } else {
          console.error("Failed to fetch Cakto payment links");
        }
      } catch (e) {
        console.error("Error fetching Cakto payment links:", e);
      }
    };

    fetchCaktoLinks();

    const verifySession = async () => {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const userData = await res.json();
          setUser(userData);
          await checkPlan(userData.id);
        }
      } catch (e) {
        console.error("Session verification failed", e);
      } finally {
        setLoading(false);
      }
    };
    verifySession();
  }, []);

  const handleLogin = async (u: User) => {
    setUser(u);
    await checkPlan(u.id);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      setUser(null);
      setHasPlan(null);
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen relative bg-[#030014]">
        <AnimatedBackground />
        <div className="relative z-10">
          <Routes>
            <Route path="/" element={<Landing onLogin={handleLogin} user={user} />} />
            <Route path="/login" element={user ? (user.isEmailVerified ? <Navigate to="/app" /> : <div className="min-h-screen flex items-center justify-center bg-[#030014] px-6"><Login onLogin={handleLogin} /></div>) : <div className="min-h-screen flex items-center justify-center bg-[#030014] px-6"><Login onLogin={handleLogin} /></div>} />
            <Route path="/pricing" element={<Pricing caktoPaymentLinks={caktoPaymentLinks} />} />
            <Route 
              path="/onboarding" 
              element={user ? (user.isEmailVerified ? <Onboarding user={user} /> : <Navigate to="/login" />) : <Navigate to="/login" />} 
            />
            <Route 
              path="/app/*" 
              element={
                user ? (
                  !user.isEmailVerified ? (
                    <Navigate to="/login" />
                  ) : !user.isSubscribed ? (
                    <Navigate to="/pricing" />
                  ) : hasPlan === false ? (
                    <Navigate to="/onboarding" />
                  ) : (
                    <Dashboard user={user} onLogout={handleLogout} />
                  )
                ) : (
                  <Navigate to="/login" />
                )
              } 
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;