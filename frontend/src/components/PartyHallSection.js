import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Calendar, Clock, Users, Music, UtensilsCrossed } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';

export default function PartyHallSection() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_type: 'Birthday',
    date: '',
    time: '',
    guests: '50',
    catering: false,
    decor_package: 'Classic',
    special_requests: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/bookings/party-hall', formData);
      toast.success('Party hall booking received! We\'ll contact you shortly.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        event_type: 'Birthday',
        date: '',
        time: '',
        guests: '50',
        catering: false,
        decor_package: 'Classic',
        special_requests: '',
      });
      setShowForm(false);
    } catch (error) {
      toast.error('Failed to submit booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="party-hall-section" className="relative min-h-screen bg-[#0F0F10] py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-[#E0E0E0] mb-6">
            Party Hall
          </h2>
          <p className="text-lg md:text-xl text-[#A89F91] max-w-2xl mx-auto leading-relaxed">
            Host unforgettable celebrations in our versatile party hall. From birthdays to corporate events, we create memories that last.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8 hover:border-[#D4AF37]/30 transition-colors"
            data-testid="party-hall-feature-capacity"
          >
            <Users className="w-12 h-12 text-[#D4AF37] mb-4" />
            <h3 className="text-2xl font-semibold text-[#E0E0E0] mb-3">Capacity</h3>
            <p className="text-[#A89F91] leading-relaxed">Accommodates up to 150 guests with flexible seating arrangements</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8 hover:border-[#D4AF37]/30 transition-colors"
            data-testid="party-hall-feature-music"
          >
            <Music className="w-12 h-12 text-[#D4AF37] mb-4" />
            <h3 className="text-2xl font-semibold text-[#E0E0E0] mb-3">DJ & Music</h3>
            <p className="text-[#A89F91] leading-relaxed">Professional DJ setup and sound system included</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8 hover:border-[#D4AF37]/30 transition-colors"
            data-testid="party-hall-feature-catering"
          >
            <UtensilsCrossed className="w-12 h-12 text-[#D4AF37] mb-4" />
            <h3 className="text-2xl font-semibold text-[#E0E0E0] mb-3">Catering</h3>
            <p className="text-[#A89F91] leading-relaxed">Custom menus and full-service catering options available</p>
          </motion.div>
        </div>

        {/* Decor Packages */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-[#E0E0E0] mb-8 text-center">Decor Packages</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Classic', desc: 'Elegant and timeless decor', color: '#D4AF37' },
              { name: 'Retro', desc: 'Vintage Bangalore vibes', color: '#8B2635' },
              { name: 'Luxury', desc: 'Premium and opulent styling', color: '#4A0404' },
            ].map((pkg, index) => (
              <div
                key={pkg.name}
                className="bg-[#1A120B]/30 border border-white/5 rounded-sm p-6 text-center hover:border-[#D4AF37]/30 transition-colors"
                data-testid={`decor-package-${pkg.name.toLowerCase()}`}
              >
                <div className="w-16 h-16 rounded-full mx-auto mb-4" style={{ backgroundColor: pkg.color, opacity: 0.3 }} />
                <h4 className="text-xl font-semibold text-[#E0E0E0] mb-2">{pkg.name}</h4>
                <p className="text-[#A89F91] text-sm">{pkg.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <button
            data-testid="party-hall-book-btn"
            data-lenis-prevent
            onClick={() => setShowForm(!showForm)}
            className="bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 glow-gold-hover"
          >
            {showForm ? 'Hide Booking Form' : 'Book Party Hall'}
          </button>
        </motion.div>

        {/* Booking Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="max-w-2xl mx-auto bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8"
            data-testid="party-hall-booking-form"
          >
            <h3 className="text-3xl font-bold text-[#E0E0E0] mb-8 text-center">Party Hall Booking</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-[#A89F91] mb-2 block">Name</Label>
                  <Input
                    data-testid="party-name-input"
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
                    data-testid="party-email-input"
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
                    data-testid="party-phone-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block">Event Type</Label>
                  <Select value={formData.event_type} onValueChange={(value) => setFormData({ ...formData, event_type: value })}>
                    <SelectTrigger data-testid="party-event-type-select" className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0]">
                      <SelectItem value="Birthday">Birthday</SelectItem>
                      <SelectItem value="Corporate">Corporate Event</SelectItem>
                      <SelectItem value="Wedding">Wedding Reception</SelectItem>
                      <SelectItem value="Anniversary">Anniversary</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>Date</span>
                  </Label>
                  <Input
                    type="date"
                    data-testid="party-date-input"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>Time</span>
                  </Label>
                  <Input
                    type="time"
                    data-testid="party-time-input"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Expected Guests</span>
                  </Label>
                  <Input
                    type="number"
                    data-testid="party-guests-input"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]"
                    min="20"
                    max="150"
                    required
                  />
                </div>

                <div>
                  <Label className="text-[#A89F91] mb-2 block">Decor Package</Label>
                  <Select value={formData.decor_package} onValueChange={(value) => setFormData({ ...formData, decor_package: value })}>
                    <SelectTrigger data-testid="party-decor-select" className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all text-[#E0E0E0]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A120B] border-[#D4AF37]/30 text-[#E0E0E0]">
                      <SelectItem value="Classic">Classic</SelectItem>
                      <SelectItem value="Retro">Retro</SelectItem>
                      <SelectItem value="Luxury">Luxury</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="catering"
                  data-testid="party-catering-checkbox"
                  checked={formData.catering}
                  onCheckedChange={(checked) => setFormData({ ...formData, catering: checked })}
                  className="border-[#D4AF37]/30"
                />
                <Label htmlFor="catering" className="text-[#A89F91] cursor-pointer">
                  Include Catering Services
                </Label>
              </div>

              <div>
                <Label className="text-[#A89F91] mb-2 block">Special Requests</Label>
                <Textarea
                  data-testid="party-requests-textarea"
                  value={formData.special_requests}
                  onChange={(e) => setFormData({ ...formData, special_requests: e.target.value })}
                  className="bg-transparent border border-white/20 focus:border-[#D4AF37] rounded-sm px-4 py-4 text-base outline-none transition-all placeholder:text-white/20 text-[#E0E0E0] min-h-[100px]"
                  placeholder="Any specific requirements or themes?"
                />
              </div>

              <button
                type="submit"
                data-testid="party-submit-btn"
                disabled={submitting}
                className="w-full bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-gold-hover"
              >
                {submitting ? 'Submitting...' : 'Submit Booking Request'}
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </section>
  );
}
