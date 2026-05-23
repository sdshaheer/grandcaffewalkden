import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ArrowUp, Coffee } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const socialVariants = {
    hover: {
      scale: 1.15,
      rotate: 8,
      backgroundColor: 'rgba(197, 143, 88, 0.2)',
      borderColor: '#C58F58',
      color: '#C58F58',
      transition: { type: 'spring', stiffness: 300, damping: 15 }
    }
  };

  return (
    <footer className="bg-[#0C0807] text-[#B4A5A2] pt-24 pb-12 border-t border-[#C58F58]/10 font-sans text-sm font-light relative overflow-hidden">
      {/* Decorative radial lighting */}
      <div 
        className="absolute bottom-0 right-0 w-[400px] h-[400px] pointer-events-none select-none"
        style={{
          background: 'radial-gradient(circle, rgba(197, 143, 88, 0.04) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0
        }}
      />
      <div 
        className="absolute top-0 left-0 w-[300px] h-[300px] pointer-events-none select-none"
        style={{
          background: 'radial-gradient(circle, rgba(234, 213, 195, 0.02) 0%, rgba(0,0,0,0) 70%)',
          filter: 'blur(50px)',
          zIndex: 0
        }}
      />

      <div className="container max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Top Branding and Scroll-to-top */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-[#C58F58]/10 pb-12 mb-16 gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-[#C58F58]/30 flex items-center justify-center text-[#C58F58]">
              <Coffee size={20} strokeWidth={1.5} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-2xl font-semibold tracking-wider text-white">GRAND CAFFÈ</span>
              <span className="text-[9px] uppercase tracking-[0.3em] text-[#C58F58] font-bold">Walkden Sanctuary</span>
            </div>
          </div>

          <motion.button
            whileHover={{ y: -5, transition: { duration: 0.3 } }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScrollToTop}
            className="flex items-center gap-2 px-5 py-3 border border-[#C58F58]/20 hover:border-[#C58F58] text-[#C58F58] font-sans text-xs tracking-widest uppercase font-semibold transition-all duration-300 rounded-none bg-transparent cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </motion.button>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1: Brand Narrative */}
          <div className="flex flex-col gap-5 text-left">
            <span className="font-sans text-xs tracking-widest uppercase font-semibold text-white">Our Philosophy</span>
            <p className="text-xs leading-relaxed text-[#B4A5A2]/80 font-light">
              We believe in the beauty of slowness. Marrying Northern Italian roasting mastery with classic British tea rituals, we provide a sophisticated sensory escape for Walkden and beyond.
            </p>
            <span className="text-xs text-[#C58F58] font-serif italic">"Il dolce far niente — the sweetness of doing nothing."</span>
          </div>

          {/* Column 2: Hours */}
          <div className="flex flex-col gap-5 text-left">
            <span className="font-sans text-xs tracking-widest uppercase font-semibold text-white">Operating Hours</span>
            <div className="flex flex-col gap-3 text-xs text-[#B4A5A2]/90">
              <div className="flex justify-between items-center border-b border-[#C58F58]/5 pb-2">
                <span>Monday – Saturday:</span>
                <span className="font-medium text-[#F5ECE3]">8:00 AM – 4:00 PM</span>
              </div>
              <div className="flex justify-between items-center border-b border-[#C58F58]/5 pb-2">
                <span>Sunday:</span>
                <span className="text-[#C58F58] font-medium uppercase tracking-wider">Resting</span>
              </div>
              <div className="pt-1 text-[10px] text-[#C58F58] italic leading-normal flex items-start gap-1.5">
                <Clock size={12} className="shrink-0 mt-0.5" />
                <span>* Italian Afternoon Tea served Monday – Saturday from 2:00 PM to 4:00 PM (Requires 24-hour advance booking).</span>
              </div>
            </div>
          </div>

          {/* Column 3: Contact Details & Location Link */}
          <div className="flex flex-col gap-5 text-left">
            <span className="font-sans text-xs tracking-widest uppercase font-semibold text-white">Contact & Location</span>
            <div className="flex flex-col gap-4 text-xs">
              <a 
                href="https://maps.google.com/?q=1+Manchester+Rd,+Walkden,+M28+3NS" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-white transition-colors group"
              >
                <MapPin size={16} className="text-[#C58F58] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="leading-relaxed">
                  1 Manchester Rd, <br />
                  Walkden, M28 3NS
                </span>
              </a>
              <a href="tel:01615661537" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Phone size={16} className="text-[#C58F58] shrink-0" />
                <span>0161 566 1537</span>
              </a>
              <a href="mailto:enquiries@grandcaffewalkden.co.uk" className="flex items-center gap-2.5 hover:text-white transition-colors">
                <Mail size={16} className="text-[#C58F58] shrink-0" />
                <span className="truncate">enquiries@grandcaffewalkden.co.uk</span>
              </a>
            </div>
          </div>

          {/* Column 4: Social & Map Link */}
          <div className="flex flex-col gap-5 text-left">
            <span className="font-sans text-xs tracking-widest uppercase font-semibold text-white">Follow the Journey</span>
            <p className="text-xs text-[#B4A5A2]/80 leading-relaxed font-light">
              Join us online for live jazz schedules, upcoming vintages, and seasonal menu launches.
            </p>
            <div className="flex items-center gap-3.5 mt-1">
              <motion.a 
                variants={socialVariants}
                whileHover="hover"
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#C58F58]/20 text-[#B4A5A2] rounded-full flex items-center justify-center transition-colors"
                aria-label="Follow Grand Caffè Walkden on Instagram"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </motion.a>
              <motion.a 
                variants={socialVariants}
                whileHover="hover"
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border border-[#C58F58]/20 text-[#B4A5A2] rounded-full flex items-center justify-center transition-colors"
                aria-label="Follow Grand Caffè Walkden on Facebook"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </motion.a>
            </div>
            
            {/* Elegant Map Interactive CTA */}
            <div className="pt-2">
              <a 
                href="https://maps.google.com/?q=1+Manchester+Rd,+Walkden,+M28+3NS"
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[10px] tracking-widest uppercase text-[#C58F58] hover:text-[#A4703D] font-bold transition-colors"
              >
                <span>View Google Maps Layout</span>
                <span>→</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Legal / Credits */}
        <div className="border-t border-[#C58F58]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#B4A5A2]/60 font-sans">
          <span>© {currentYear} Grand Caffè Walkden. Designed as a sanctuary. All rights reserved.</span>
          <div className="flex items-center gap-6 font-light">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms of Experience</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
