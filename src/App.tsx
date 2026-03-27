/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Payments from './pages/Payments';
import NewPayment from './pages/NewPayment';
import Maintenance from './pages/Maintenance';
import NewMaintenance from './pages/NewMaintenance';
import Login from './pages/Login';
import Register from './pages/Register';
import { AuthProvider, useAuth } from './context/AuthContext';

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user && location.pathname !== '/login' && location.pathname !== '/register') {
      navigate('/login');
    }
  }, [user, navigate, location]);

  if (!user && location.pathname !== '/login' && location.pathname !== '/register') {
    return null;
  }

  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AuthGuard>
          <Routes>
            {/* Auth Pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Pages with Layout */}
            <Route path="/" element={<Layout><Dashboard /></Layout>} />
            <Route path="/maintenance" element={<Layout><Maintenance /></Layout>} />
            <Route path="/payments" element={<Layout><Payments /></Layout>} />
            <Route path="/analytics" element={<Layout><Analytics /></Layout>} />
            
            {/* Full screen forms */}
            <Route path="/maintenance/new" element={<NewMaintenance />} />
            <Route path="/payments/new" element={<NewPayment />} />
          </Routes>
        </AuthGuard>
      </Router>
    </AuthProvider>
  );
}
