import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, MessageCircle, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';

const SOCIAL_POSTS = [
  {
    id: 1,
    platform: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800',
    caption: 'Coffee as a discipline. Slow extraction highlighting the organic, floral aromatics of our direct-import Ethiopian harvest. ⏳☕ #slowcoffee #espresso',
    likes: '142',
    comments: '18',
    date: '2 HOURS AGO',
    link: 'https://instagram.com',
    aspect: 'vertical'
  },
  {
    id: 2,
    platform: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800',
    caption: 'Our signature tiered Afternoon Tea. Freshly baked rosemary scones, imported clotted cream, house fig jam, and boutique Italian dolci. 🧁✨ #afternoontea #bakery',
    likes: '284',
    comments: '42',
    date: '1 DAY AGO',
    link: 'https://instagram.com',
    aspect: 'horizontal'
  },
  {
    id: 3,
    platform: 'facebook',
    imageUrl: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=800',
    caption: 'Friday night atmosphere in the Cellar. Settle into low-lit velvet booths for smooth sax, artisanal grazing, and wood-roasted Espresso Martinis. 🎷🍷 #livejazz #walkden',
    likes: '96',
    comments: '12',
    date: '3 DAYS AGO',
    link: 'https://facebook.com',
    aspect: 'horizontal'
  },
  {
    id: 4,
    platform: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800',
    caption: 'A sanctuary carved out of the rush. Designed for moments of quiet reading, slow mornings, and warm, deliberate conversation. 🍂📖 #sanctuary #lounge',
    likes: '189',
    comments: '24',
    date: '4 DAYS AGO',
    link: 'https://instagram.com',
    aspect: 'vertical'
  },
  {
    id: 5,
    platform: 'facebook',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800',
    caption: 'Laminated by hand, baked to golden crisp perfection. Our twice-baked Sicilian pistachio croissants are fresh out of the ovens every morning at 8am. 🥐💚 #pastrycraft #italy',
    likes: '112',
    comments: '9',
    date: '5 DAYS AGO',
    link: 'https://facebook.com',
    aspect: 'vertical'
  },
  {
    id: 6,
    platform: 'instagram',
    imageUrl: 'https://images.unsplash.com/photo-1510972527409-cef5e0f066e8?q=80&w=800',
    caption: 'Dense, hazelnut crema on our signature espresso blend. Roasted slowly over oak wood in Northern Italy for notes of roasted cacao. ☕🇮🇹 #crema #espressocraft',
    likes: '221',
    comments: '31',
    date: '1 WEEK AGO',
    link: 'https://instagram.com',
    aspect: 'horizontal'
  }
];

const SocialFeed = () => {
  const [filter, setFilter] = useState('ALL');

  const filteredPosts = filter === 'ALL' 
    ? SOCIAL_POSTS 
    : SOCIAL_POSTS.filter(post => post.platform === filter.toLowerCase());

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="social" className="section-padding bg-[#F6F3EB] border-t border-[#C58F58]/15 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#C58F58]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#EAD5C3]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container max-w-[1200px] mx-auto px-6 relative z-10">
        
        {/* Editorial Header */}
        <div className="editorial-header mb-12 flex flex-col items-center">
          <span className="editorial-subtitle text-caramel">Follow The Journey</span>
          <h2 className="editorial-title font-serif text-[#1C1310] text-center tracking-tight">
            Live Feed from <span className="italic font-normal text-caramel">Our Social Parlor</span>
          </h2>
          <p className="text-[#6B5B57] text-sm md:text-base font-light tracking-wide max-w-xl text-center mt-2">
            Stay in touch with daily bakes, freshly roasted single-origin updates, and the slow, beautiful moments captured at Grand Caffè Walkden.
          </p>
          <div className="editorial-divider bg-caramel mt-6" />
        </div>

        {/* Channels Filter Selector */}
        <div className="flex justify-center gap-3 md:gap-5 mb-16">
          {['ALL', 'INSTAGRAM', 'FACEBOOK'].map((platform) => {
            const isActive = filter === platform;
            return (
              <button
                key={platform}
                onClick={() => setFilter(platform)}
                className={`px-5 py-2.5 rounded-full font-sans text-xs tracking-widest uppercase font-semibold transition-all duration-500 cursor-pointer ${
                  isActive 
                    ? 'bg-caramel text-espresso shadow-[0_8px_16px_rgba(197,143,88,0.15)]' 
                    : 'text-[#6B5B57] hover:text-[#1C1310] hover:bg-[#EAD5C3]/10'
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>

        {/* Dynamic Grid Layout */}
        <motion.div 
          key={filter}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                variants={cardVariants}
                layout
                className="glass-panel p-4 rounded-xl flex flex-col justify-between hover:shadow-2xl transition-all duration-500 bg-white border border-[#C58F58]/15 group overflow-hidden"
              >
                {/* Header detail */}
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full border border-caramel/20 flex items-center justify-center bg-cream-secondary text-caramel text-xs font-serif font-bold overflow-hidden">
                      GC
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-sans text-[11px] font-bold text-espresso tracking-wide leading-none">grandcaffewalkden</span>
                      <span className="text-[8px] text-caramel uppercase font-bold tracking-wider mt-0.5">{post.platform} update</span>
                    </div>
                  </div>
                  
                  {/* Platform Indicator Icon */}
                  <div className="text-caramel opacity-80 group-hover:scale-110 transition-transform duration-300">
                    {post.platform === 'instagram' ? (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Main Media Image */}
                <div className="relative rounded-lg overflow-hidden h-[240px] border border-caramel/5">
                  <img 
                    src={post.imageUrl} 
                    alt="Sanctuary Post" 
                    className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#0C0807]/30 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-6 text-white pointer-events-none">
                    <span className="flex items-center gap-1.5 font-sans text-xs font-semibold">
                      <Heart size={16} className="fill-white" /> {post.likes}
                    </span>
                    <span className="flex items-center gap-1.5 font-sans text-xs font-semibold">
                      <MessageCircle size={16} className="fill-white" /> {post.comments}
                    </span>
                  </div>
                </div>

                {/* Content description */}
                <div className="mt-4 flex flex-col justify-between flex-grow">
                  <div>
                    <p className="text-[#6B5B57] text-xs font-light leading-relaxed text-left line-clamp-3">
                      <strong className="font-semibold text-espresso mr-1.5">grandcaffewalkden</strong>
                      {post.caption}
                    </p>
                  </div>
                  
                  {/* Footer details */}
                  <div className="mt-4 pt-3 border-t border-caramel/10 flex justify-between items-center">
                    <span className="font-sans text-[8px] text-[#B4A5A2] tracking-wider font-semibold">{post.date}</span>
                    <a 
                      href={post.link}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[9px] tracking-widest uppercase font-bold text-caramel hover:text-caramel-hover transition-colors cursor-pointer"
                    >
                      <span>VIEW POST</span>
                      <ArrowUpRight size={10} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom invitation banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 p-8 rounded-xl bg-[#1C1310] text-[#FDFBF7] flex flex-col md:flex-row items-center justify-between border border-[#C58F58]/20 gap-6 text-center md:text-left"
        >
          <div className="space-y-1">
            <span className="font-sans text-[10px] tracking-[0.25em] text-[#C58F58] uppercase font-bold flex items-center gap-1.5 justify-center md:justify-start">
              <Sparkles size={12} /> Walk-ins Welcome
            </span>
            <h3 className="font-serif text-2xl text-cream font-light">Visit Us Daily at 1 Manchester Road</h3>
            <p className="text-xs text-[#B4A5A2]/80 font-light max-w-lg">
              No reservation or booking needed. Just drop in and experience the ultimate standard of Italian wood-roasted coffee crafting and slow, refined dining.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full md:w-auto">
            <a 
              href="https://maps.google.com/?q=1+Manchester+Rd,+Walkden,+M28+3NS"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-[#C58F58] text-[#C58F58] hover:bg-[#C58F58] hover:text-[#1C1310] font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300 cursor-pointer"
            >
              <span>Get Directions</span>
            </a>
            
            <a 
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F5ECE3] hover:bg-[#C58F58] text-[#1C1310] font-sans text-xs tracking-widest uppercase font-bold transition-all duration-300 cursor-pointer"
            >
              <span>Follow on Instagram</span>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default SocialFeed;
