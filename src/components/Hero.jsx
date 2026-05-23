import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Compass, ArrowRight } from 'lucide-react';

const Hero = () => {
  // 1. Dynamic operating hours logic
  const checkOperatingHours = () => {
    // Current day: 0 is Sunday, 1-6 are Mon-Sat
    const day = new Date().getDay();
    if (day === 0) {
      return {
        statusText: "We're resting on Sunday | Reopening Monday 8am",
        isOpen: false,
      };
    } else {
      return {
        statusText: "Open Today: 8am - 4pm",
        isOpen: true,
      };
    }
  };

  const { statusText, isOpen } = checkOperatingHours();

  // 2. Generate randomized floating aroma particles for premium steam effect
  const particles = Array.from({ length: 28 }).map((_, i) => {
    const size = Math.random() * 8 + 4; // between 4px and 12px
    const initialX = Math.random() * 100; // random horizontal start %
    const delay = Math.random() * 6; // delays up to 6 seconds
    const duration = Math.random() * 10 + 8; // slower, floatier durations: 8s to 18s
    const opacity = Math.random() * 0.15 + 0.05; // soft, subtle opacity
    const drift = Math.random() * 60 - 30; // random drift in pixels
    
    return {
      id: i,
      size,
      initialX,
      delay,
      duration,
      opacity,
      drift,
    };
  });

  // Framer Motion Stagger Containers
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1], // Luxury cubic easing
      },
    },
  };

  const wordVariants = {
    hidden: { y: '100%' },
    visible: {
      y: 0,
      transition: {
        duration: 1.4,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const glowVariants = {
    animate: {
      opacity: [0.2, 0.35, 0.2],
      scale: [1, 1.05, 1],
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.3, 1],
      opacity: [0.6, 1, 0.6],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  // Smooth scroll helper for Hero buttons
  const handleScrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#0C0807] text-[#F5ECE3] px-6 md:px-12"
      style={{
        zIndex: 1,
      }}
    >
      {/* Cinematic Background Layer */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-10000 ease-out scale-105"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(12, 8, 7, 0.82) 0%, rgba(28, 19, 16, 0.5) 40%, rgba(28, 19, 16, 0.55) 70%, rgba(12, 8, 7, 0.98) 100%), url('https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=2000')`,
          zIndex: -2,
        }}
      />

      {/* Luxury Radial Gold Lighting Glows */}
      <motion.div
        variants={glowVariants}
        animate="animate"
        className="absolute w-[80vw] h-[80vw] md:w-[50vw] md:h-[50vw] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(197, 143, 88, 0.12) 0%, rgba(0,0,0,0) 70%)',
          top: '25%',
          left: '25%',
          zIndex: -1,
        }}
      />
      <motion.div
        variants={glowVariants}
        animate="animate"
        className="absolute w-[60vw] h-[60vw] rounded-full blur-[100px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(234, 213, 195, 0.06) 0%, rgba(0,0,0,0) 75%)',
          bottom: '10%',
          right: '15%',
          zIndex: -1,
        }}
      />

      {/* Floating Coffee Aroma/Steam Particles */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#EAD5C3]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.initialX}%`,
              bottom: '-5%',
              filter: 'blur(3px)',
              opacity: p.opacity,
            }}
            animate={{
              y: ['0vh', '-105vh'],
              x: ['0px', `${p.drift}px`, `${p.drift * -0.5}px`, `${p.drift * 1.5}px`],
              opacity: [0, p.opacity, p.opacity + 0.15, p.opacity, 0],
              scale: [0.8, 1.2, 1.6, 2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'easeOut',
            }}
          />
        ))}
      </div>

      {/* Cinematic Centered Editorial Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-[1200px] w-full text-center flex flex-col items-center justify-center pt-24 pb-16 z-10"
      >
        {/* Dynamic Operating Hours Capsule */}
        <motion.div
          variants={itemVariants}
          className="glass-panel-dark px-6 py-2.5 rounded-full inline-flex items-center gap-3 border border-[#C58F58]/20 backdrop-blur-md shadow-2xl mb-8 group hover:border-[#C58F58]/40 transition-colors duration-500 cursor-pointer"
          onClick={() => handleScrollToSection('booking')}
        >
          <span className="relative flex h-2 w-2">
            <motion.span
              variants={pulseVariants}
              animate="animate"
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
                isOpen ? 'bg-emerald-400' : 'bg-amber-500'
              }`}
            />
            <span
              className={`relative inline-flex rounded-full h-2 w-2 ${
                isOpen ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
            />
          </span>
          <span className="font-sans text-xs tracking-[0.25em] uppercase font-light text-[#EAD5C3] group-hover:text-white transition-colors duration-300">
            {statusText}
          </span>
        </motion.div>

        {/* Serif Subtle Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-[11px] tracking-[0.4em] uppercase text-[#C58F58] font-medium mb-5"
        >
          Established 2024 • Artisanal Coffee & Dining Sanctuary
        </motion.p>

        {/* Elegant Title with Word-by-Word Slide Up */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light tracking-[0.02em] leading-[1.05] text-[#F5ECE3] select-none mb-8">
          {["Grand", "Caffè", "Walkden"].map((word, index) => (
            <div
              key={index}
              className="inline-block overflow-hidden mr-3 sm:mr-4 md:mr-6"
            >
              <motion.span
                variants={wordVariants}
                className="inline-block origin-bottom"
              >
                {word}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Small Elegant Divider */}
        <motion.div
          variants={itemVariants}
          className="w-16 h-[1px] bg-[#C58F58]/60 mb-8"
        />

        {/* Outfit Premium Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-sans text-base sm:text-lg md:text-xl font-light tracking-[0.06em] text-[#B4A5A2] max-w-[650px] mb-12 leading-relaxed"
        >
          Artistry in Every Brew, Elegance in Every Detail. Join us for a sensory journey through classic Italian heritage and modern culinary design.
        </motion.p>

        {/* Luxury CTA Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full px-4"
        >
          <button
            onClick={() => handleScrollToSection('menu')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border border-[#C58F58] hover:bg-[#C58F58] hover:text-[#1C1310] font-sans text-xs tracking-[0.2em] uppercase font-semibold text-[#C58F58] hover:shadow-[0_15px_30px_rgba(197,143,88,0.2)] transition-all duration-500"
          >
            <span>Explore the Menu</span>
            <Compass size={14} className="opacity-80" />
          </button>
          
          <button
            onClick={() => handleScrollToSection('booking')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#F5ECE3] hover:bg-[#C58F58] text-[#1C1310] font-sans text-xs tracking-[0.2em] uppercase font-semibold hover:shadow-[0_15px_30px_rgba(197,143,88,0.3)] transition-all duration-500"
          >
            <span>Reserve a Table</span>
            <ArrowRight size={14} />
          </button>
        </motion.div>
      </motion.div>

      {/* Interactive Awwwards-style floating scroll-down indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 1 }}
        onClick={() => handleScrollToSection('heritage')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3.5 cursor-pointer z-20 group"
      >
        <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-[#B4A5A2] group-hover:text-[#C58F58] transition-colors duration-500">
          Scroll to Explore
        </span>
        <div className="w-[22px] h-[38px] rounded-full border border-[#C58F58]/35 flex justify-center p-1.5 group-hover:border-[#C58F58] transition-all duration-500 shadow-lg">
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-[#C58F58]"
            animate={{
              y: [0, 16, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </div>
      </motion.div>

      {/* Soft Bottom Shadow Overlay to blend with next section */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0C0807] to-transparent pointer-events-none"
        style={{ zIndex: 1 }}
      />
    </section>
  );
};

export default Hero;
