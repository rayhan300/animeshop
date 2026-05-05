import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const typewriterTexts = [
  'Streetwear Redefined.',
  'Anime Meets Fashion.',
  'Unleash Your Inner Hero.',
  'Wear Your Story.',
];

export default function Hero() {
  const [textIndex, setTextIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typewriterTexts[textIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < currentText.length) {
      timeout = setTimeout(() => setDisplayedText(currentText.slice(0, displayedText.length + 1)), 80);
    } else if (!isDeleting && displayedText.length === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText.length > 0) {
      timeout = setTimeout(() => setDisplayedText(currentText.slice(0, displayedText.length - 1)), 40);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setTextIndex((prev) => (prev + 1) % typewriterTexts.length);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, textIndex]);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-24">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg" />
      
      {/* Animated orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(184,41,221,0.15) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.3, 1], x: [0, 50, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,45,149,0.12) 0%, transparent 70%)' }}
        animate={{ scale: [1.2, 1, 1.2], x: [0, -40, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(0,240,255,0.08) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.4, 1], x: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating particles */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[#b829dd]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
            y: [0, -100 - Math.random() * 200],
          }}
          transition={{
            duration: 3 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#b829dd]/30 bg-[#b829dd]/10"
            >
              <Sparkles size={14} className="text-[#b829dd]" />
              <span className="font-[Rajdhani] text-sm font-semibold text-[#b829dd] tracking-wider uppercase">
                New Collection 2026
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h2 className="font-[Orbitron] text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1]">
                <span className="block text-white">WEAR THE</span>
                <span className="block bg-gradient-to-r from-[#ff2d95] via-[#b829dd] to-[#00f0ff] bg-clip-text text-transparent glow-text">
                  ANIME
                </span>
                <span className="block text-white">SPIRIT</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="h-8"
            >
              <p className="font-[Orbitron] text-lg sm:text-xl text-[#00f0ff] glow-text-cyan">
                {displayedText}
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="text-[#ff2d95]"
                >
                  |
                </motion.span>
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-gray-400 text-lg max-w-lg leading-relaxed font-[Rajdhani]"
            >
              Premium anime-inspired streetwear that blends Japanese culture with modern fashion.
              Drop shoulders, oversized fits, and bold graphics — designed for the next generation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255,45,149,0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff2d95] to-[#b829dd] text-white font-[Rajdhani] font-bold text-lg rounded-xl transition-all duration-300"
              >
                Shop Now
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight size={20} />
                </motion.span>
              </motion.a>
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-8 py-4 border border-[#00f0ff]/30 text-[#00f0ff] font-[Rajdhani] font-bold text-lg rounded-xl hover:bg-[#00f0ff]/10 transition-all duration-300"
              >
                Explore Collection
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex gap-8 pt-4"
            >
              {[
                { value: '10K+', label: 'Happy Fans' },
                { value: '500+', label: 'Designs' },
                { value: '50+', label: 'Countries' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-[Orbitron] text-2xl font-bold bg-gradient-to-r from-[#ff2d95] to-[#b829dd] bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-gray-500 text-sm font-[Rajdhani]">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Animated T-Shirt */}
          <div className="relative flex justify-center items-center">
            {/* Glow ring behind */}
            <motion.div
              className="absolute w-[350px] h-[350px] sm:w-[450px] sm:h-[450px] rounded-full border border-[#b829dd]/20"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full border border-[#ff2d95]/15"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute w-[250px] h-[250px] sm:w-[350px] sm:h-[350px] rounded-full border border-[#00f0ff]/10"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />

            {/* Floating dots on the rings */}
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  background: ['#ff2d95', '#b829dd', '#00f0ff'][i],
                  boxShadow: `0 0 10px ${['#ff2d95', '#b829dd', '#00f0ff'][i]}`,
                }}
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 15 + i * 5,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                initial={{
                  x: (150 + i * 25) * Math.cos(0),
                  y: (150 + i * 25) * Math.sin(0),
                }}
              />
            ))}

            {/* T-shirt image */}
            <motion.div
              className="relative z-10"
              animate={{
                y: [0, -20, 0],
                rotateY: [0, 5, -5, 0],
              }}
              transition={{
                y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                rotateY: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              style={{ perspective: 1000 }}
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-b from-[#b829dd]/20 via-transparent to-[#ff2d95]/20 blur-3xl rounded-full"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
              <img
                src="/images/hero-tshirt.png"
                alt="Anime Drop Shoulder T-Shirt"
                className="w-[300px] sm:w-[400px] lg:w-[450px] relative z-10 drop-shadow-[0_0_30px_rgba(184,41,221,0.3)]"
              />
            </motion.div>

            {/* Price tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, type: 'spring' }}
              className="absolute bottom-10 right-0 sm:right-5 z-20"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="px-4 py-3 rounded-xl bg-[#12121a]/90 backdrop-blur-sm border border-[#ff2d95]/30 shadow-[0_0_20px_rgba(255,45,149,0.2)]"
              >
                <p className="text-gray-400 text-xs font-[Rajdhani]">Starting at</p>
                <p className="font-[Orbitron] text-xl font-bold text-[#ff2d95]">600 BDT</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden py-3 bg-[#12121a]/80 border-t border-b border-[#2a2a3e]">
        <div className="flex whitespace-nowrap marquee-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              {['FREE SHIPPING WORLDWIDE', '★', 'NEW DROPS EVERY WEEK', '★', 'PREMIUM QUALITY', '★', 'ANIME INSPIRED', '★', 'LIMITED EDITIONS', '★', 'JOIN THE COMMUNITY', '★'].map((text, j) => (
                <span
                  key={j}
                  className={`font-[Rajdhani] text-sm font-semibold tracking-[0.2em] ${
                    text === '★' ? 'text-[#ff2d95]' : 'text-gray-500'
                  }`}
                >
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
