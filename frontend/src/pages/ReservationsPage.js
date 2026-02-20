import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Calendar, Clock, Users, MapPin, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function ReservationsPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    location: 'Indoor',
    special_requests: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/reservations/table', formData);
      setConfirmed(true);
      toast.success('Table reserve maadidvi 👍');
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          date: '',
          time: '',
          guests: '2',
          location: 'Indoor',
          special_requests: '',
        });
        setConfirmed(false);
      }, 3000);
    } catch (error) {
      toast.error('Swalpa problem aagide. Try again maadi');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] py-12">
      <div className="max-w-4xl mx-auto px-6">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-[#D4AF37] hover:text-[#F5E6D3] mb-8 transition-colors"
          data-testid="back-to-home-btn"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-mono uppercase tracking-widest text-sm">Back to Home</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-[#E0E0E0] mb-4">
            Table Reservation
          </h1>
          <p className="text-lg md:text-xl text-[#A89F91] leading-relaxed">
            Namaskara, welcome to Jāga. Table reserve maadi, full chill maadi.
          </p>
        </motion.div>

        {confirmed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A120B]/50 border-2 border-[#D4AF37] backdrop-blur-md rounded-sm p-12 text-center"
            data-testid="confirmation-message"
          >
            <div className="text-6xl mb-6">🎉</div>
            <h2 className="text-4xl font-bold text-[#D4AF37] mb-4">Booking confirm aagide!</h2>
            <p className="text-xl text-[#E0E0E0] mb-2">Super aagide 👍</p>
            <p className="text-[#A89F91] mb-6">We'll see you at Jāga. Full enjoy maadi!</p>
            <div className="text-sm text-[#A89F91]">
              Confirmation sent to {formData.email}
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8"
            data-testid="reservation-form"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-[#A89F91] mb-2 block">Hesaru (Name)</Label>
                  <Input
                    id="name"
                    data-testid="reservation-name-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-[#A89F91] mb-2 block">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    data-testid="reservation-email-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-[#A89F91] mb-2 block">Phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    data-testid="reservation-phone-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="guests" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Guests</span>
                  </Label>
                  <Select value={formData.guests} onValueChange={(value) => setFormData({ ...formData, guests: value })}>
                    <SelectTrigger data-testid="reservation-guests-select" data-lenis-prevent className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0] z-[9999]">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <SelectItem key={num} value={String(num)}>
                          {num} {num === 1 ? 'jana' : 'jana'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="date" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Date</span>
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    data-testid="reservation-date-input"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="time" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Time</span>
                  </Label>
                  <Input
                    id="time"
                    type="time"
                    data-testid="reservation-time-input"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="location" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Location (Indoor / Rooftop)</span>
                </Label>
                <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
                  <SelectTrigger data-testid="reservation-location-select" data-lenis-prevent className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0] z-[9999]">
                    <SelectItem value="Indoor">Indoor (Ulle)</SelectItem>
                    <SelectItem value="Rooftop">Rooftop (Mele)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="special_requests" className="text-[#A89F91] mb-2 block">Special Requests (Optional)</Label>
                <Textarea
                  id="special_requests"
                  data-testid="reservation-requests-textarea"
                  value={formData.special_requests}
                  onChange={(e) => setFormData({ ...formData, special_requests: e.target.value })}
                  className="bg-transparent border border-white/20 focus:border-[#D4AF37] rounded-sm px-4 py-4 text-base outline-none transition-all placeholder:text-white/20 text-[#E0E0E0] min-h-[100px]"
                  placeholder="Anything special? Heli (Tell us)"
                />
              </div>

              <button
                type="submit"
                data-testid="reservation-submit-btn"
                data-lenis-prevent
                disabled={submitting}
                className="w-full bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-gold-hover"
              >
                {submitting ? 'Swalpa wait maadi...' : 'Confirm Reservation'}
              </button>
            </form>
          </motion.div>
        )}

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-[#A89F91]"
        >
          <p className="text-sm mb-2">📍 Nagarbhavi, Bengaluru, Karnataka 560072</p>
          <p className="text-xs">Friends jothe enjoy maadi • Full chill maadi</p>
        </motion.div>
      </div>
    </div>
  );
}