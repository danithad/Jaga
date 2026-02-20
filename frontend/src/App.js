import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from '@/pages/HomePage';
import ReservationsPage from '@/pages/ReservationsPage';
import StayBookingPage from '@/pages/StayBookingPage';
import AdminLoginPage from '@/pages/AdminLoginPage';
import AdminDashboard from '@/pages/AdminDashboard';
import '@/App.css';

function App() {
  useEffect(() => {
    // Add grain effect to body
    document.body.classList.add('grain');
    
    // Update page title
    document.title = 'Jāga - Drink. Dine. Stay. | Nagarbhavi, Bengaluru';
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/reservations" element={<ReservationsPage />} />
        <Route path="/stay" element={<StayBookingPage />} />
        <Route path="/book-a-stay" element={<StayBookingPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;