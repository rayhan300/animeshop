import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'login' | 'signup';
}

export default function AuthModal({ isOpen, onClose, mode: initialMode }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'signup') {
      if (!formData.name.trim()) {
        setError('Please enter your name');
        return;
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setError('Please enter a valid email');
        return;
      }
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }
      // Store user in localStorage
      const users = JSON.parse(localStorage.getItem('afc_users') || '[]');
      const exists = users.find((u: { email: string }) => u.email === formData.email);
      if (exists) {
        setError('Account already exists with this email');
        return;
      }
      users.push({ name: formData.name, email: formData.email, password: formData.password });
      localStorage.setItem('afc_users', JSON.stringify(users));
      localStorage.setItem('afc_current_user', JSON.stringify({ name: formData.name, email: formData.email }));
      setSubmitted(true);
    } else {
      // Login
      if (!formData.email.trim() || !formData.password.trim()) {
        setError('Please fill in all fields');
        return;
      }
      const users = JSON.parse(localStorage.getItem('afc_users') || '[]');
      const user = users.find(
        (u: { email: string; password: string }) =>
          u.email === formData.email && u.password === formData.password
      );
      if (!user) {
        setError('Invalid email or password');
        return;
      }
      localStorage.setItem('afc_current_user', JSON.stringify({ name: user.name, email: user.email }));
      setSubmitted(true);
    }
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'signup' : 'login');
    setError('');
    setSubmitted(false);
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[90]"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring' as const, stiffness: 300, damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md z-[100] px-4"
          >
            <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0f] border border-[#2a2a3e] shadow-[0_0_60px_rgba(184,41,221,0.2)]">
              {/* Top gradient */}
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-[#ff2d95] via-[#b829dd] to-[#00f0ff]" />

              {/* Close button */}
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleClose}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#1a1a2e] flex items-center justify-center text-gray-400 hover:text-white transition-colors"
              >
                <X size={16} />
              </motion.button>

              <div className="p-8">
                {submitted ? (
                  /* Success State */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring' as const, delay: 0.2 }}
                      className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-[#39ff14]/20 to-[#00f0ff]/20 flex items-center justify-center"
                    >
                      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#39ff14" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </motion.div>
                    <h3 className="font-[Orbitron] text-2xl font-bold text-white mb-2">
                      {mode === 'login' ? 'Welcome Back!' : 'Account Created!'}
                    </h3>
                    <p className="text-gray-400 font-[Rajdhani] text-lg mb-6">
                      {mode === 'login'
                        ? 'You have successfully logged in.'
                        : 'Your account has been created successfully.'}
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleClose}
                      className="px-8 py-3 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold rounded-xl"
                    >
                      Continue Shopping
                    </motion.button>
                  </motion.div>
                ) : (
                  <>
                    {/* Header */}
                    <div className="text-center mb-8">
                      <h3 className="font-[Orbitron] text-2xl font-bold text-white mb-1">
                        {mode === 'login' ? 'Welcome Back' : 'Join the Army'}
                      </h3>
                      <p className="text-gray-400 font-[Rajdhani]">
                        {mode === 'login'
                          ? 'Login to your Anime Fashion Corner account'
                          : 'Create your account and start shopping'}
                      </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {mode === 'signup' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="relative"
                        >
                          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input
                            type="text"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full pl-12 pr-4 py-3.5 bg-[#12121a] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] placeholder-gray-500 focus:outline-none focus:border-[#b829dd]/50 transition-colors"
                          />
                        </motion.div>
                      )}

                      <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full pl-12 pr-4 py-3.5 bg-[#12121a] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] placeholder-gray-500 focus:outline-none focus:border-[#b829dd]/50 transition-colors"
                        />
                      </div>

                      <div className="relative">
                        <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Password"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          className="w-full pl-12 pr-12 py-3.5 bg-[#12121a] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] placeholder-gray-500 focus:outline-none focus:border-[#b829dd]/50 transition-colors"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>

                      {mode === 'signup' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="relative"
                        >
                          <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                          <input
                            type="password"
                            placeholder="Confirm Password"
                            value={formData.confirmPassword}
                            onChange={(e) =>
                              setFormData({ ...formData, confirmPassword: e.target.value })
                            }
                            className="w-full pl-12 pr-4 py-3.5 bg-[#12121a] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] placeholder-gray-500 focus:outline-none focus:border-[#b829dd]/50 transition-colors"
                          />
                        </motion.div>
                      )}

                      {/* Error */}
                      <AnimatePresence>
                        {error && (
                          <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-red-400 text-sm font-[Rajdhani] bg-red-400/10 px-4 py-2 rounded-lg"
                          >
                            {error}
                          </motion.p>
                        )}
                      </AnimatePresence>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, boxShadow: '0 0 25px rgba(255,45,149,0.4)' }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold text-lg rounded-xl"
                      >
                        {mode === 'login' ? 'Login' : 'Create Account'}
                        <ArrowRight size={18} />
                      </motion.button>
                    </form>

                    {/* Switch mode */}
                    <p className="text-center text-gray-400 font-[Rajdhani] mt-6">
                      {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
                      <button
                        onClick={switchMode}
                        className="text-[#ff2d95] font-semibold hover:underline"
                      >
                        {mode === 'login' ? 'Sign Up' : 'Login'}
                      </button>
                    </p>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
