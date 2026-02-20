import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Calendar, Users, Bed, Wifi, Coffee, Wind, ArrowLeft } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ROOM_PRICES = {
  'Deluxe': 3500,
  'Premium': 5000,
  'Suite': 7500,
};

export default function StayBookingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    room_type: 'Deluxe',
    check_in: '',
    check_out: '',
    guests: '2',
  });
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const calculateTotal = () => {
    if (!formData.check_in || !formData.check_out) return 0;
    const checkIn = new Date(formData.check_in);
    const checkOut = new Date(formData.check_out);
    const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
    if (nights <= 0) return 0;
    return nights * ROOM_PRICES[formData.room_type];
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const total = calculateTotal();
    if (total <= 0) {
      toast.error('Please select valid check-in and check-out dates');
      setSubmitting(false);
      return;
    }

    try {
      const bookingData = { ...formData, total_price: total };
      await api.post('/bookings/stay', bookingData);
      setConfirmed(true);
      toast.success('Room booking confirmed!');
      
      setTimeout(() => {
        setFormData({
          name: '',
          email: '',
          phone: '',
          room_type: 'Deluxe',
          check_in: '',
          check_out: '',
          guests: '2',
        });
        setConfirmed(false);
      }, 4000);
    } catch (error) {
      toast.error('Failed to create booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] py-12">
      <div className="max-w-6xl mx-auto px-6">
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
            Stay With Us
          </h1>
          <p className="text-lg md:text-xl text-[#A89F91] leading-relaxed">
            Experience boutique comfort at Jāga. Where Old Bangalore charm meets modern luxury.
          </p>
        </motion.div>

        {!confirmed && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {[
              {
                type: 'Deluxe',
                price: 3500,
                features: ['Queen Bed', 'City View', 'Wi-Fi', 'Breakfast'],
                image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=500',
              },
              {
                type: 'Premium',
                price: 5000,
                features: ['King Bed', 'Balcony', 'Mini Bar', 'Room Service'],
                image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=500',
              },
              {
                type: 'Suite',
                price: 7500,
                features: ['Living Area', 'Premium Amenities', 'Drinks', 'Butler Service'],
                image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=500',
              },
            ].map((room, index) => (
              <motion.div
                key={room.type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-[#1A120B]/50 border backdrop-blur-md rounded-sm overflow-hidden transition-all cursor-pointer ${
                  formData.room_type === room.type ? 'border-[#D4AF37]' : 'border-white/5 hover:border-[#D4AF37]/30'
                }`}
                onClick={() => setFormData({ ...formData, room_type: room.type })}
                data-testid={`room-type-${room.type.toLowerCase()}`}
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.type}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-[#E0E0E0] mb-2">{room.type}</h3>
                  <p className="text-3xl font-bold text-[#D4AF37] mb-4">₹{room.price}<span className="text-sm text-[#A89F91] font-normal">/night</span></p>
                  <ul className="space-y-2">
                    {room.features.map((feature, i) => (
                      <li key={i} className="text-[#A89F91] text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {confirmed ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#1A120B]/50 border-2 border-[#D4AF37] backdrop-blur-md rounded-sm p-12 text-center"
            data-testid="stay-confirmation-message"
          >
            <div className="text-6xl mb-6">✨</div>
            <h2 className="text-4xl font-bold text-[#D4AF37] mb-4">Room Booked Successfully!</h2>
            <p className="text-xl text-[#E0E0E0] mb-2">Your stay is confirmed</p>
            <p className="text-[#A89F91] mb-6">See you soon at Jāga 🏨</p>
            <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm p-6 inline-block">
              <p className="text-[#A89F91] text-sm mb-2">Total Amount</p>
              <p className="text-4xl font-bold text-[#D4AF37]">₹{calculateTotal()}</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8"
            data-testid="stay-booking-form"
          >
            <h3 className="text-3xl font-bold text-[#E0E0E0] mb-8 text-center">Book Your Stay</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-[#A89F91] mb-2 block">Name</Label>
                  <Input
                    data-testid="stay-name-input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="Your Name"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block">Email</Label>
                  <Input
                    type="email"
                    data-testid="stay-email-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block">Phone</Label>
                  <Input
                    type="tel"
                    data-testid="stay-phone-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Guests</span>
                  </Label>
                  <Select value={formData.guests} onValueChange={(value) => setFormData({ ...formData, guests: value })}>
                    <SelectTrigger data-testid="stay-guests-select" data-lenis-prevent className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0] z-[9999]">
                      {[1, 2, 3, 4].map((num) => (
                        <SelectItem key={num} value={String(num)}>
                          {num} {num === 1 ? 'Guest' : 'Guests'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Check-in</span>
                  </Label>
                  <Input
                    type="date"
                    data-testid="stay-checkin-input"
                    value={formData.check_in}
                    onChange={(e) => setFormData({ ...formData, check_in: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Check-out</span>
                  </Label>
                  <Input
                    type="date"
                    data-testid="stay-checkout-input"
                    value={formData.check_out}
                    onChange={(e) => setFormData({ ...formData, check_out: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>
              </div>

              {calculateTotal() > 0 && (
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-sm p-6 text-center">
                  <p className="text-[#A89F91] mb-2">Total Price</p>
                  <p className="text-4xl font-bold text-[#D4AF37]" data-testid="stay-total-price">₹{calculateTotal()}</p>
                  <p className="text-sm text-[#A89F91] mt-2">
                    {Math.ceil((new Date(formData.check_out) - new Date(formData.check_in)) / (1000 * 60 * 60 * 24))} {Math.ceil((new Date(formData.check_out) - new Date(formData.check_in)) / (1000 * 60 * 60 * 24)) === 1 ? 'night' : 'nights'}
                  </p>
                </div>
              )}

              <button
                type="submit"
                data-testid="stay-submit-btn"
                data-lenis-prevent
                disabled={submitting}
                className="w-full bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-gold-hover"
              >
                {submitting ? 'Processing...' : 'Confirm Booking'}
              </button>
            </form>
          </motion.div>
        )}

        {/* Amenities */}
        {!confirmed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <h3 className="text-2xl font-bold text-[#E0E0E0] mb-6 text-center">Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Wifi, label: 'High-Speed Wi-Fi' },
                { icon: Coffee, label: 'Filter Coffee' },
                { icon: Wind, label: 'Air Conditioning' },
                { icon: Bed, label: 'Premium Bedding' },
              ].map((amenity, index) => (
                <div key={index} className="text-center">
                  <amenity.icon className="w-10 h-10 text-[#D4AF37] mx-auto mb-3" />
                  <p className="text-[#A89F91] text-sm">{amenity.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-12 text-center text-[#A89F91]"
        >
          <p className="text-sm mb-2">📍 Nagarbhavi, Bengaluru, Karnataka 560072</p>
          <p className="text-xs">Experience comfort and luxury at Jāga</p>
        </motion.div>
      </div>
    </div>
  );
}