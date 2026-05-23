import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    rating: 5,
    text: "The Italian Afternoon Tea here is a masterpiece. The freshly baked cannoli and warm scones, served with standard-setting espresso, made our afternoon unforgettable. The level of care in every detail is rare.",
    author: "Isabella M.",
    location: "Worsley",
    tag: "Afternoon Tea"
  },
  {
    id: 2,
    rating: 5,
    text: "Grand Caffè Walkden feels like a slice of Milan transported to Manchester. The atmosphere is warm, refined, and the aroma of roasted coffee as you walk in is intoxicating. It has become our weekend sanctuary.",
    author: "David T.",
    location: "Boothstown",
    tag: "Atmosphere & Coffee"
  },
  {
    id: 3,
    rating: 5,
    text: "Finally, a place that understands the true art of Italian espresso. Their macchiato is absolute perfection, the sfogliatella is crisp and authentic, and the team treats you like old family friends.",
    author: "Elena R.",
    location: "Walkden",
    tag: "Artisanal Coffee"
  },
  {
    id: 4,
    rating: 5,
    text: "We booked the private lounge for an intimate family gathering, and the experience was flawless. Impeccable service, beautiful grazing boards, and an incredibly sophisticated, cozy setting.",
    author: "Marcus G.",
    location: "Swinton",
    tag: "Private Hire"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef(null);

  // Slide transition variants
  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 260, damping: 26 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 }
      }
    },
    exit: (dir) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { duration: 0.4, ease: 'easeIn' },
        opacity: { duration: 0.3 }
      }
    })
  };

  // Clear and reset the auto-play timer
  const resetAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    if (!isHovered) {
      autoPlayRef.current = setInterval(() => {
        handleNext();
      }, 7000);
    }
  };

  useEffect(() => {
    resetAutoPlay();
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [currentIndex, isHovered]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleDotClick = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Swipe support for touch screens
  const swipeConfidenceThreshold = 10000;
  const swipePower = (offset, velocity) => {
    return Math.abs(offset) * velocity;
  };

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipe = swipePower(offset.x, velocity.x);
    if (swipe < -swipeConfidenceThreshold) {
      handleNext();
    } else if (swipe > swipeConfidenceThreshold) {
      handlePrev();
    }
  };

  return (
    <section 
      id="testimonials"
      className="bg-[#1C1310] py-24 md:py-32 relative overflow-hidden border-t border-b border-[#C58F58]/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Aesthetic Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,143,88,0.06),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(12,8,7,0.8),transparent_70%)]" />
      
      {/* Decorative vertical lines */}
      <div className="hidden lg:block absolute left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C58F58]/10 to-transparent" />
      <div className="hidden lg:block absolute right-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#C58F58]/10 to-transparent" />

      <div className="container relative z-10 max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="font-sans text-xs md:text-sm font-semibold tracking-[0.3em] text-[#C58F58] uppercase block mb-3"
          >
            Guest Diaries
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-[#FDFBF7] tracking-tight"
          >
            Stories of Warmth & Flavor
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="w-16 h-[1px] bg-[#C58F58] mx-auto mt-6"
          />
        </div>

        {/* Carousel Container */}
        <div className="relative min-h-[380px] md:min-h-[300px] flex items-center justify-center">
          
          {/* Giant Decorative Serif Quote Mark */}
          <div className="absolute top-0 left-4 md:left-12 text-[#C58F58]/10 pointer-events-none select-none">
            <Quote size={120} strokeWidth={0.5} className="fill-[#C58F58]/5" />
          </div>

          <div className="w-full relative overflow-hidden px-4 md:px-12 py-6">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={1}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing select-none flex flex-col items-center text-center"
              >
                {/* Category Tag */}
                <span className="font-sans text-[10px] tracking-[0.25em] uppercase px-3 py-1 border border-[#C58F58]/20 text-[#C58F58] rounded-full mb-6 font-medium bg-[#17110F]">
                  {testimonials[currentIndex].tag}
                </span>

                {/* Stars */}
                <div className="flex gap-1 mb-8 text-[#C58F58]">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.08, duration: 0.3 }}
                    >
                      <Star size={16} className="fill-[#C58F58]" />
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Quote Text */}
                <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl text-[#F6F3EB] italic leading-relaxed md:leading-loose font-light max-w-3xl mb-8 md:mb-10 px-2 md:px-6">
                  "{testimonials[currentIndex].text}"
                </blockquote>

                {/* Author Info */}
                <div className="flex flex-col items-center">
                  <cite className="font-sans not-italic text-sm md:text-base font-semibold tracking-wider text-[#FDFBF7] uppercase">
                    {testimonials[currentIndex].author}
                  </cite>
                  <span className="font-sans text-xs text-[#B4A5A2] mt-1 font-light tracking-wide">
                    {testimonials[currentIndex].location}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="absolute left-0 right-0 flex justify-between px-2 pointer-events-none">
            {/* Left Button */}
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(197, 143, 88, 0.15)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handlePrev}
              className="pointer-events-auto p-3.5 border border-[#C58F58]/20 bg-[#17110F]/80 text-[#C58F58] hover:text-[#FDFBF7] hover:border-[#C58F58] transition-all duration-300 backdrop-blur-md rounded-full shadow-lg"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} strokeWidth={1.5} />
            </motion.button>

            {/* Right Button */}
            <motion.button
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(197, 143, 88, 0.15)' }}
              whileTap={{ scale: 0.95 }}
              onClick={handleNext}
              className="pointer-events-auto p-3.5 border border-[#C58F58]/20 bg-[#17110F]/80 text-[#C58F58] hover:text-[#FDFBF7] hover:border-[#C58F58] transition-all duration-300 backdrop-blur-md rounded-full shadow-lg"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} strokeWidth={1.5} />
            </motion.button>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-3.5 mt-12 md:mt-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="relative p-2 focus:outline-none group"
              aria-label={`Go to slide ${index + 1}`}
            >
              {/* Dot Ring */}
              <div 
                className={`w-3.5 h-3.5 rounded-full border border-[#C58F58] flex items-center justify-center transition-all duration-500 ${
                  index === currentIndex ? 'scale-100' : 'scale-75 border-opacity-30'
                }`}
              >
                {/* Dot Center */}
                <div 
                  className={`w-1.5 h-1.5 rounded-full bg-[#C58F58] transition-all duration-500 ${
                    index === currentIndex ? 'opacity-100' : 'opacity-0 scale-50 group-hover:opacity-40 group-hover:scale-75'
                  }`}
                />
              </div>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
