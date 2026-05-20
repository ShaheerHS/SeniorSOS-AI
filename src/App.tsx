/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import SOSEmergency from './pages/SOSEmergency';
import BigDialer from './pages/BigDialer';
import Contacts from './pages/Contacts';
import SendLocationAlert from './pages/SendLocationAlert';
import HelpBell from './pages/HelpBell';
import IntercomCall from './pages/IntercomCall';
import PermissionsSetup from './pages/PermissionsSetup';
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import { AuthProvider, useAuth } from './contexts/AuthContext';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-20 h-20 border-[8px] border-blue-200 border-t-blue-700 rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
          <Route path="/sos" element={<ProtectedRoute><SOSEmergency /></ProtectedRoute>} />
          <Route path="/dialer" element={<ProtectedRoute><BigDialer /></ProtectedRoute>} />
          <Route path="/contacts" element={<ProtectedRoute><Contacts /></ProtectedRoute>} />
          <Route path="/location" element={<ProtectedRoute><SendLocationAlert /></ProtectedRoute>} />
          <Route path="/help" element={<ProtectedRoute><HelpBell /></ProtectedRoute>} />
          <Route path="/intercom" element={<ProtectedRoute><IntercomCall /></ProtectedRoute>} />
          <Route path="/permissions" element={<ProtectedRoute><PermissionsSetup /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
