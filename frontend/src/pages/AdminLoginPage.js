import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Mail } from 'lucide-react';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await api.post('/admin/login', formData);
      localStorage.setItem('admin_token', response.data.token);
      localStorage.setItem('admin_email', response.data.email);
      toast.success('Login successful!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error('Invalid credentials');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0F0F10] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gradient-gold mb-4" style={{ lineHeight: '1.2' }}>Jāga</h1>
          <p className="text-[#A89F91] uppercase tracking-widest text-sm font-mono">Admin Portal</p>
        </div>

        <div className="bg-[#1A120B]/50 border border-white/5 backdrop-blur-md rounded-sm p-8">
          <h2 className="text-2xl font-bold text-[#E0E0E0] mb-8 text-center">Sign In</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>Email</span>
              </Label>
              <Input
                id="email"
                type="email"
                data-testid="admin-email-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                placeholder="admin@jaga.blr"
                required
              />
            </div>

            <div>
              <Label htmlFor="password" className="text-[#A89F91] mb-2 block flex items-center gap-2">
                <Lock className="w-4 h-4" />
                <span>Password</span>
              </Label>
              <Input
                id="password"
                type="password"
                data-testid="admin-password-input"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="bg-transparent border-b border-white/20 focus:border-[#D4AF37] rounded-none px-0 py-4 text-lg outline-none transition-all placeholder:text-white/20 text-[#E0E0E0]"
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              data-testid="admin-login-btn"
              disabled={submitting}
              className="w-full bg-[#D4AF37] text-black hover:bg-[#F5E6D3] rounded-none uppercase font-mono tracking-widest text-sm px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed glow-gold-hover"
            >
              {submitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <a
              href="/"
              className="text-[#A89F91] hover:text-[#D4AF37] transition-colors text-sm"
              data-testid="back-to-home-link"
            >
              ← Back to Home
            </a>
          </div>
        </div>

        <p className="text-center text-[#A89F91] text-xs mt-8">
          Default credentials for testing: admin@jaga.blr / admin123
        </p>
      </motion.div>
    </div>
  );
}
