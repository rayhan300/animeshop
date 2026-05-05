import { motion } from 'framer-motion';
import { Globe, Mail, MessageCircle, Sparkles } from 'lucide-react';

const founders = [
  {
    name: 'Abu Rayhan',
    role: 'Co-Founder & Designer Head & IT Expert',
    image: '/images/founder1.png',
    bio: 'A visionary designer and tech expert who blends cutting-edge IT solutions with creative fashion design. Abu Rayhan leads the creative direction and digital infrastructure of Anime Fashion Corner.',
    social: { twitter: '#', instagram: '#', linkedin: '#' },
    gradient: 'from-[#ff2d95] to-[#b829dd]',
    glowColor: 'rgba(255,45,149,0.3)',
  },
  {
    name: 'Arafat Hossain',
    role: 'Co-Founder & Sales and Marketing',
    image: '/images/founder2.png',
    bio: 'A marketing strategist with a passion for anime culture. Arafat Hossain drives the brand growth, community building, and ensures every customer gets the best anime fashion experience.',
    social: { twitter: '#', instagram: '#', linkedin: '#' },
    gradient: 'from-[#b829dd] to-[#00f0ff]',
    glowColor: 'rgba(0,240,255,0.3)',
  },
];

export default function Founders() {
  return (
    <section id="founders" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#b829dd]/3 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#b829dd]/30 bg-[#b829dd]/10 mb-6"
            animate={{ borderColor: ['rgba(184,41,221,0.3)', 'rgba(255,45,149,0.3)', 'rgba(0,240,255,0.3)', 'rgba(184,41,221,0.3)'] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <Sparkles size={14} className="text-[#b829dd]" />
            <span className="font-[Rajdhani] text-sm font-semibold text-[#b829dd] tracking-wider uppercase">
              The Visionaries
            </span>
          </motion.div>
          <h2 className="font-[Orbitron] text-4xl sm:text-5xl font-black text-white mb-4">
            MEET THE{' '}
            <span className="bg-gradient-to-r from-[#ff2d95] via-[#b829dd] to-[#00f0ff] bg-clip-text text-transparent">
              FOUNDERS
            </span>
          </h2>
          <p className="text-gray-400 font-[Rajdhani] text-lg max-w-2xl mx-auto">
            Two passionate anime and fashion enthusiasts who turned their love for Japanese culture
            into a global streetwear movement.
          </p>
        </motion.div>

        {/* Founders Cards */}
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {founders.map((founder, index) => (
            <motion.div
              key={founder.name}
              initial={{ opacity: 0, y: 60, rotateY: index === 0 ? -15 : 15 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#12121a] to-[#0a0a0f] border border-[#2a2a3e] hover:border-[#b829dd]/40 transition-all duration-500">
                {/* Glow effect on hover */}
                <motion.div
                  className="absolute -inset-1 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                  style={{ background: `linear-gradient(135deg, ${founder.glowColor}, transparent)` }}
                />

                <div className="relative p-8">
                  {/* Image */}
                  <div className="relative mb-6 mx-auto w-48 h-48">
                    {/* Rotating ring */}
                    <motion.div
                      className={`absolute -inset-2 rounded-full bg-gradient-to-r ${founder.gradient} opacity-60`}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                      style={{ mask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))', WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 3px), black calc(100% - 2px))' }}
                    />
                    <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-[#2a2a3e]">
                      <img
                        src={founder.image}
                        alt={founder.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
                    </div>

                    {/* Status dot */}
                    <motion.div
                      className="absolute bottom-2 right-2 w-4 h-4 rounded-full bg-[#39ff14] border-2 border-[#0a0a0f]"
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </div>

                  {/* Info */}
                  <div className="text-center space-y-3">
                    <h3 className="font-[Orbitron] text-xl font-bold text-white group-hover:text-[#ff2d95] transition-colors duration-300">
                      {founder.name}
                    </h3>
                    <p className={`font-[Rajdhani] text-sm font-semibold tracking-wider uppercase bg-gradient-to-r ${founder.gradient} bg-clip-text text-transparent`}>
                      {founder.role}
                    </p>
                    <p className="text-gray-400 font-[Rajdhani] text-base leading-relaxed">
                      {founder.bio}
                    </p>

                    {/* Social links */}
                    <div className="flex justify-center gap-3 pt-4">
                      {[
                        { icon: Globe, href: founder.social.twitter },
                        { icon: Mail, href: founder.social.instagram },
                        { icon: MessageCircle, href: founder.social.linkedin },
                      ].map((social, i) => (
                        <motion.a
                          key={i}
                          href={social.href}
                          whileHover={{ scale: 1.2, y: -3 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-10 h-10 rounded-full bg-[#1a1a2e] border border-[#2a2a3e] flex items-center justify-center text-gray-400 hover:text-white hover:border-[#b829dd]/50 transition-all duration-300"
                        >
                          <social.icon size={16} />
                        </motion.a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 text-center max-w-3xl mx-auto"
        >
          <div className="relative p-8 rounded-2xl bg-[#12121a]/50 border border-[#2a2a3e]">
            <motion.div
              className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#b829dd] to-transparent"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <p className="font-[Space_Grotesk] text-xl text-gray-300 italic leading-relaxed">
              "We don't just sell clothes — we craft armor for the modern-day hero. Every thread carries
              the spirit of anime, every design tells a story worth wearing."
            </p>
            <p className="mt-4 font-[Rajdhani] text-[#b829dd] font-semibold tracking-wider">
              — ABU RAYHAN & ARAFAT HOSSAIN, FOUNDERS
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
