import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Calendar, Clock, Users, MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

export default function TableReservationForm() {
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/reservations/table', formData);
      toast.success('Table reservation confirmed! Check your phone for confirmation.');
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
    } catch (error) {
      toast.error('Failed to create reservation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8"
      data-testid="table-reservation-form"
    >
      <h3 className="text-3xl font-bold text-[#E0E0E0] mb-8 text-center">Reserve Your Table</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="name" className="text-[#A89F91] mb-2 block">Name</Label>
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
            <Label htmlFor="phone" className="text-[#A89F91] mb-2 block flex items-center gap-2">
              <span>Phone</span>
            </Label>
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
                    {num} {num === 1 ? 'Guest' : 'Guests'}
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
            <span>Location</span>
          </Label>
          <Select value={formData.location} onValueChange={(value) => setFormData({ ...formData, location: value })}>
            <SelectTrigger data-testid="reservation-location-select" data-lenis-prevent className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0] z-[9999]">
              <SelectItem value="Indoor">Indoor</SelectItem>
              <SelectItem value="Rooftop">Rooftop</SelectItem>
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
            placeholder="Any dietary restrictions or special occasions?"
          />
        </div>

        <button
          type="submit"
          data-testid="reservation-submit-btn"
          disabled={submitting}
          className="w-full bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-gold-hover"
        >
          {submitting ? 'Submitting...' : 'Confirm Reservation'}
        </button>
      </form>
    </motion.div>
  );
}
