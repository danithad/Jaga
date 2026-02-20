import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#0F0F10] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-4xl font-bold text-gradient-gold mb-4">Jāga</h3>
            <p className="text-[#A89F91] text-sm leading-relaxed">
              Drink. Dine. Stay.
              <br />
              Idu namma Bengaluru
            </p>
            <p className="text-[#A89F91] text-xs mt-4 italic">
              Slow evenings, strong drinks
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#E0E0E0] font-semibold mb-4 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: 'Menu', href: '/#menu-section' },
                { label: 'Rooftop (Mele)', href: '/#rooftop-section' },
                { label: 'Party Hall', href: '/#party-hall-section' },
                { label: 'Reservations', href: '/reservations' },
                { label: 'Stay', href: '/stay' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className=\"text-[#A89F91] hover:text-[#D4AF37] transition-colors text-sm\"
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/ /g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#E0E0E0] font-semibold mb-4 uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-[#A89F91] text-sm">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Nagarbhavi, Bengaluru, Karnataka 560072</span>
              </li>
              <li className="flex items-center gap-3 text-[#A89F91] text-sm">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+91 XXXXX XXXXX</span>
              </li>
              <li className="flex items-center gap-3 text-[#A89F91] text-sm">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@jaga.blr</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-[#E0E0E0] font-semibold mb-4 uppercase tracking-widest text-sm">Hours</h4>
            <ul className="space-y-2 text-[#A89F91] text-sm">
              <li>Monday - Thursday: 5 PM - 12 AM</li>
              <li>Friday - Sunday: 12 PM - 1 AM</li>
              <li className="text-[#D4AF37] font-semibold mt-4">Banni, friends jothe enjoy maadi</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#A89F91] text-sm">
            © 2026 Jāga. All rights reserved.
          </p>
          
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/jaga.blr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A89F91] hover:text-[#D4AF37] transition-colors"
              data-testid="footer-instagram-link"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="/admin/login"
              className="text-[#A89F91] hover:text-[#D4AF37] transition-colors text-sm font-mono"
              data-testid="footer-admin-link"
            >
              Admin
            </a>
          </div>
        </div>

        {/* Cultural Message */}
        <div className="mt-8 text-center">
          <p className="text-[#A89F91] text-xs italic">
            Illi time slow aagutte • Stories start here
          </p>
        </div>
      </div>
    </footer>
  );
}
