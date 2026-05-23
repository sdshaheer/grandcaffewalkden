import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee, Clock } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track page scroll to shrink navbar and change opacity
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Heritage', href: '#heritage' },
    { name: 'Our Menu', href: '#menu' },
    { name: 'Lounge & Events', href: '#events' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Enquiries', href: '#booking' }
  ];

  // Smooth scroll handler
  const handleScrollTo = (e, targetId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.getElementById(targetId.substring(1));
    if (targetElement) {
      const offset = 80; // Navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = targetElement.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          height: isScrolled ? '75px' : '95px',
          background: isScrolled 
            ? 'rgba(28, 19, 16, 0.95)' 
            : 'rgba(28, 19, 16, 0.45)',
          borderBottom: isScrolled 
            ? '1px solid rgba(197, 143, 88, 0.25)' 
            : '1px solid rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(15px)',
          WebkitBackdropFilter: 'blur(15px)',
        }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 transition-all duration-500 ease-in-out text-[#F5ECE3]"
      >
        <div className="max-w-[1400px] w-full mx-auto flex items-center justify-between">
          {/* Logo Brand */}
          <a 
            href="#hero" 
            onClick={(e) => handleScrollTo(e, '#hero')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <motion.div
              whileHover={{ rotate: 15 }}
              className="text-[#D4A373] transition-colors"
            >
              <Coffee size={24} strokeWidth={1.5} />
            </motion.div>
            <span className="font-serif text-xl md:text-2xl font-semibold tracking-wider text-[#F5ECE3] group-hover:text-[#D4A373] transition-colors">
              GRAND CAFFÈ
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="relative font-sans text-xs tracking-[0.2em] uppercase font-light text-[#EAD5C3] hover:text-[#D4A373] transition-colors py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4A373] scale-x-0 origin-right transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-hover:origin-left" />
              </a>
            ))}
          </div>

          {/* Booking CTA Button (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#booking"
              onClick={(e) => handleScrollTo(e, '#booking')}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-[#C58F58] hover:bg-[#C58F58] hover:text-[#1C1310] font-sans text-xs tracking-widest uppercase font-medium transition-all duration-300"
            >
              <span>Book Afternoon Tea</span>
            </a>
          </div>

          {/* Mobile Hamburguer Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F5ECE3] hover:text-[#D4A373] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Fullscreen Overlay Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#1C1310] flex flex-col justify-between p-8 pt-32 text-[#F5ECE3] lg:hidden"
          >
            <div className="flex flex-col gap-6 justify-center items-center h-full">
              {navLinks.map((link, index) => (
                <motion.a
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleScrollTo(e, link.href)}
                  className="font-serif text-3xl font-light hover:text-[#D4A373] transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.a
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1, duration: 0.5 }}
                href="#booking"
                onClick={(e) => handleScrollTo(e, '#booking')}
                className="mt-6 px-8 py-3 bg-[#C58F58] text-[#1C1310] font-sans font-medium text-sm tracking-widest uppercase hover:bg-[#A4703D] transition-colors"
              >
                Book Afternoon Tea
              </motion.a>
            </div>

            {/* Micro Details (Mobile Footer info inside Menu) */}
            <div className="flex flex-col items-center gap-2 text-center text-xs text-[#B4A5A2] border-t border-rgba(255,255,255,0.05) pt-6">
              <span className="flex items-center gap-1.5"><Clock size={12} /> Mon - Sat: 8am - 4pm | Sun: Closed</span>
              <span>1 Manchester Rd, Walkden, M28 3NS</span>
              <span>0161 566 1537</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
