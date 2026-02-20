import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LogOut, Calendar, Users, PartyPopper, Bed, Menu, Check, X } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tableReservations, setTableReservations] = useState([]);
  const [partyBookings, setPartyBookings] = useState([]);
  const [stayBookings, setStayBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const adminEmail = localStorage.getItem('admin_email');

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      navigate('/admin/login');
      return;
    }
    fetchAllBookings();
  }, [navigate]);

  const fetchAllBookings = async () => {
    setLoading(true);
    try {
      const [tables, parties, stays] = await Promise.all([
        api.get('/reservations/table'),
        api.get('/bookings/party-hall'),
        api.get('/bookings/stay'),
      ]);
      setTableReservations(tables.data);
      setPartyBookings(parties.data);
      setStayBookings(stays.data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_email');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const updateReservationStatus = async (id, status) => {
    try {
      await api.put(`/reservations/table/${id}/status?status=${status}`);
      toast.success('Status updated');
      fetchAllBookings();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const updatePartyStatus = async (id, status) => {
    try {
      await api.put(`/bookings/party-hall/${id}/status?status=${status}`);
      toast.success('Status updated');
      fetchAllBookings();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const updateStayStatus = async (id, status) => {
    try {
      await api.put(`/bookings/stay/${id}/status?status=${status}`);
      toast.success('Status updated');
      fetchAllBookings();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-500';
      case 'cancelled':
        return 'text-red-500';
      case 'pending':
      default:
        return 'text-yellow-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0F0F10] flex items-center justify-center">
        <div className="text-[#D4AF37] text-xl font-mono">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0F0F10]">
      {/* Header */}
      <header className="bg-[#1A120B] border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gradient-gold" style={{ lineHeight: '1.2' }}>Jāga Admin</h1>
            <p className="text-[#A89F91] text-sm">{adminEmail}</p>
          </div>
          <button
            onClick={handleLogout}
            data-testid="admin-logout-btn"
            className="flex items-center gap-2 border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 rounded-none uppercase font-mono tracking-widest text-xs px-6 py-3 transition-all duration-300"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-6" data-testid="stat-table-reservations">
            <div className="flex items-center gap-4 mb-2">
              <Calendar className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-2xl font-bold text-[#E0E0E0]">{tableReservations.length}</h3>
            </div>
            <p className="text-[#A89F91] text-sm uppercase tracking-widest">Table Reservations</p>
          </div>
          
          <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-6" data-testid="stat-party-bookings">
            <div className="flex items-center gap-4 mb-2">
              <PartyPopper className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-2xl font-bold text-[#E0E0E0]">{partyBookings.length}</h3>
            </div>
            <p className="text-[#A89F91] text-sm uppercase tracking-widest">Party Hall Bookings</p>
          </div>
          
          <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-6" data-testid="stat-stay-bookings">
            <div className="flex items-center gap-4 mb-2">
              <Bed className="w-8 h-8 text-[#D4AF37]" />
              <h3 className="text-2xl font-bold text-[#E0E0E0]">{stayBookings.length}</h3>
            </div>
            <p className="text-[#A89F91] text-sm uppercase tracking-widest">Stay Bookings</p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="table" className="w-full">
          <TabsList className="bg-[#1A120B] border border-white/5 mb-8">
            <TabsTrigger value="table" data-testid="tab-table-reservations">Table Reservations</TabsTrigger>
            <TabsTrigger value="party" data-testid="tab-party-hall">Party Hall</TabsTrigger>
            <TabsTrigger value="stay" data-testid="tab-stay">Stay</TabsTrigger>
          </TabsList>

          {/* Table Reservations */}
          <TabsContent value="table">
            <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#2A1F1D] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Contact</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Date & Time</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Guests</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Location</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tableReservations.length > 0 ? (
                      tableReservations.map((reservation, index) => (
                        <tr key={reservation.id} className="border-b border-white/5 hover:bg-[#2A1F1D]/30" data-testid={`table-reservation-row-${index}`}>
                          <td className="px-6 py-4 text-[#E0E0E0]">{reservation.name}</td>
                          <td className="px-6 py-4 text-[#A89F91] text-sm">
                            {reservation.email}<br />
                            {reservation.phone}
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">
                            {reservation.date}<br />
                            <span className="text-[#A89F91] text-sm">{reservation.time}</span>
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{reservation.guests}</td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{reservation.location}</td>
                          <td className="px-6 py-4">
                            <span className={`uppercase text-xs font-mono ${getStatusColor(reservation.status)}`}>
                              {reservation.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              {reservation.status !== 'confirmed' && (
                                <button
                                  onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                                  className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-500 rounded transition-colors"
                                  title="Confirm"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              {reservation.status !== 'cancelled' && (
                                <button
                                  onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                                  className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="7" className="text-center py-12 text-[#A89F91]">No reservations yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Party Hall Bookings */}
          <TabsContent value="party">
            <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#2A1F1D] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Contact</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Event Type</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Date & Time</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Guests</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Decor</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {partyBookings.length > 0 ? (
                      partyBookings.map((booking, index) => (
                        <tr key={booking.id} className="border-b border-white/5 hover:bg-[#2A1F1D]/30" data-testid={`party-booking-row-${index}`}>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.name}</td>
                          <td className="px-6 py-4 text-[#A89F91] text-sm">
                            {booking.email}<br />
                            {booking.phone}
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.event_type}</td>
                          <td className="px-6 py-4 text-[#E0E0E0]">
                            {booking.date}<br />
                            <span className="text-[#A89F91] text-sm">{booking.time}</span>
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.guests}</td>
                          <td className="px-6 py-4 text-[#A89F91] text-sm">
                            {booking.decor_package}<br />
                            {booking.catering && <span className="text-[#D4AF37]">+Catering</span>}
                          </td>
                          <td className="px-6 py-4">
                            <span className={`uppercase text-xs font-mono ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              {booking.status !== 'confirmed' && (
                                <button
                                  onClick={() => updatePartyStatus(booking.id, 'confirmed')}
                                  className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-500 rounded transition-colors"
                                  title="Confirm"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              {booking.status !== 'cancelled' && (
                                <button
                                  onClick={() => updatePartyStatus(booking.id, 'cancelled')}
                                  className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-12 text-[#A89F91]">No bookings yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Stay Bookings */}
          <TabsContent value="stay">
            <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#2A1F1D] border-b border-white/5">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Name</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Contact</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Room Type</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Check-in/out</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Guests</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Total</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Status</th>
                      <th className="px-6 py-4 text-left text-xs font-mono uppercase tracking-widest text-[#A89F91]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stayBookings.length > 0 ? (
                      stayBookings.map((booking, index) => (
                        <tr key={booking.id} className="border-b border-white/5 hover:bg-[#2A1F1D]/30" data-testid={`stay-booking-row-${index}`}>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.name}</td>
                          <td className="px-6 py-4 text-[#A89F91] text-sm">
                            {booking.email}<br />
                            {booking.phone}
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.room_type}</td>
                          <td className="px-6 py-4 text-[#E0E0E0]">
                            <div className="text-sm">
                              <div>{booking.check_in}</div>
                              <div className="text-[#A89F91]">{booking.check_out}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-[#E0E0E0]">{booking.guests}</td>
                          <td className="px-6 py-4 text-[#D4AF37] font-semibold">₹{booking.total_price}</td>
                          <td className="px-6 py-4">
                            <span className={`uppercase text-xs font-mono ${getStatusColor(booking.status)}`}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              {booking.status !== 'confirmed' && (
                                <button
                                  onClick={() => updateStayStatus(booking.id, 'confirmed')}
                                  className="p-2 bg-green-600/20 hover:bg-green-600/30 text-green-500 rounded transition-colors"
                                  title="Confirm"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                              )}
                              {booking.status !== 'cancelled' && (
                                <button
                                  onClick={() => updateStayStatus(booking.id, 'cancelled')}
                                  className="p-2 bg-red-600/20 hover:bg-red-600/30 text-red-500 rounded transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="8" className="text-center py-12 text-[#A89F91]">No bookings yet</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
