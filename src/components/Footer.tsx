import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Heart, ArrowUp } from 'lucide-react';

const footerLinks = {
  shop: [
    { name: "Men's Collection", href: '#products' },
    { name: "Women's Collection", href: '#products' },
    { name: 'Bags & Backpacks', href: '#products' },
    { name: 'Wallets & Accessories', href: '#products' },
    { name: 'New Arrivals', href: '#products' },
    { name: 'Sale', href: '#products' },
  ],
  company: [
    { name: 'About Us', href: '#founders' },
    { name: 'Our Story', href: '#founders' },
    { name: 'Careers', href: '#' },
    { name: 'Press', href: '#' },
    { name: 'Blog', href: '#' },
  ],
  support: [
    { name: 'Help Center', href: '#' },
    { name: 'Shipping Info', href: '#' },
    { name: 'Returns & Exchanges', href: '#' },
    { name: 'Size Guide', href: '#' },
    { name: 'Track Order', href: '#' },
  ],
};

export default function Footer({ onAdminOpen }: { onAdminOpen?: () => void }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#060609] border-t border-[#2a2a3e]">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#b829dd] to-transparent" />

      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden p-8 sm:p-12 bg-gradient-to-r from-[#12121a] to-[#1a1a2e] border border-[#2a2a3e] mb-16"
        >
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-[#ff2d95]/10 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-[#b829dd]/10 blur-[80px]" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center gap-8">
            <div className="flex-1 text-center lg:text-left">
              <h3 className="font-[Orbitron] text-2xl sm:text-3xl font-bold text-white mb-2">
                JOIN THE{' '}
                <span className="bg-gradient-to-r from-[#ff2d95] to-[#b829dd] bg-clip-text text-transparent">
                  ANIME ARMY
                </span>
              </h3>
              <p className="text-gray-400 font-[Rajdhani] text-lg">
                Subscribe for exclusive drops, early access, and 10% off your first order.
              </p>
            </div>
            <div className="w-full lg:w-auto flex gap-3">
              <div className="relative flex-1 lg:w-80">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-4 bg-[#0a0a0f] border border-[#2a2a3e] rounded-xl text-white font-[Rajdhani] placeholder-gray-500 focus:outline-none focus:border-[#b829dd]/50 transition-colors"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,45,149,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-4 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold rounded-xl flex items-center gap-2"
              >
                <Send size={18} />
                <span className="hidden sm:inline">Subscribe</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Anime Fashion Corner"
                className="w-12 h-12 rounded-full border-2 border-[#b829dd]/50"
              />
              <div>
                <h3 className="font-[Orbitron] text-lg font-bold bg-gradient-to-r from-[#ff2d95] via-[#b829dd] to-[#00f0ff] bg-clip-text text-transparent">
                  Anime Fashion
                </h3>
                <p className="font-[Orbitron] text-xs text-[#b829dd] tracking-[0.3em] -mt-0.5">CORNER</p>
              </div>
            </div>
            <p className="text-gray-400 font-[Rajdhani] text-base leading-relaxed max-w-sm">
              Premium anime-inspired streetwear for the bold and the brave.
              Where Japanese culture meets modern fashion.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400 font-[Rajdhani]">
                <MapPin size={16} className="text-[#b829dd]" />
                <span>Feni, Bangladesh</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 font-[Rajdhani]">
                <Phone size={16} className="text-[#ff2d95]" />
                <span>+880 1748-834165</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400 font-[Rajdhani]">
                <Mail size={16} className="text-[#00f0ff]" />
                <span>animefashioncorner@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h4 className="font-[Orbitron] text-sm font-bold text-white uppercase tracking-wider">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 font-[Rajdhani] hover:text-[#ff2d95] transition-colors duration-300 text-base"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#2a2a3e] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 font-[Rajdhani] text-sm flex items-center gap-1">
            Made with <Heart size={14} className="text-[#ff2d95] fill-[#ff2d95]" /> by Anime Fashion Corner &copy; 2026. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-500 hover:text-[#b829dd] font-[Rajdhani] text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-500 hover:text-[#b829dd] font-[Rajdhani] text-sm transition-colors">
              Terms of Service
            </a>
            <button onClick={() => onAdminOpen?.()} className="text-gray-600 hover:text-[#b829dd] font-[Rajdhani] text-xs transition-colors">
              Admin
            </button>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff2d95] to-[#b829dd] flex items-center justify-center text-white shadow-[0_0_15px_rgba(255,45,149,0.3)]"
            >
              <ArrowUp size={18} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
