import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Award, Compass, Sparkles } from 'lucide-react';

const About = () => {
  // Animation presets
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const imageHover = {
    hover: { 
      scale: 1.05,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="heritage" className="section-padding bg-cream relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-cream-secondary opacity-60 blur-3xl pointer-events-none -mr-48 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-beige/10 opacity-40 blur-3xl pointer-events-none -ml-64 -mb-64" />

      <div className="container relative z-10">
        
        {/* Editorial Header */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="editorial-header"
        >
          <span className="editorial-subtitle">The Dialogue of Two Cultures</span>
          <h2 className="editorial-title font-serif text-[#1C1310] tracking-tight">
            Marrying Italian Craftsmanship <br />
            <span className="italic font-normal text-caramel">with the Elegant British Lounge</span>
          </h2>
          <div className="editorial-divider" />
        </motion.div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Narrative (Spans 6 cols on large screens) */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="lg:col-span-6 flex flex-col gap-6 text-[#2B1F1D]"
          >
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl font-light leading-relaxed font-sans text-text-dark"
            >
              Born at the crossroads of two timeless traditions, <strong className="font-medium text-espresso">Grand Caffè Walkden</strong> is an elegant dialogue between the vibrant soul of an authentic Italian caffeteria and the polished, relaxed warmth of a classic British social lounge.
            </motion.p>

            <motion.p 
              variants={fadeIn}
              className="text-[#6B5B57] font-light leading-relaxed"
            >
              Our heritage is rooted in the meticulous art of wood-roasted espresso, hand-crafted pastries, and slow, intentional dining. From the morning’s first velvet ristretto to the gentle chime of afternoon teacups, we cultivate a space where time slows down, allowing the rush of modern life to dissolve into refined conversation.
            </motion.p>

            <motion.p 
              variants={fadeIn}
              className="text-[#6B5B57] font-light leading-relaxed"
            >
              Every element of our café has been curated to inspire. From the marble countertops reflecting our Italian heritage to the deep velvet seating and warm brass fixtures that echo the classic clubs of Great Britain, we invite you to linger, connect, and savor the details.
            </motion.p>

            {/* Micro Details / Milestones Grid */}
            <motion.div 
              variants={fadeIn}
              className="grid grid-cols-3 gap-6 pt-6 border-t border-[#C58F58]/20 mt-4"
            >
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-caramel">100%</span>
                <span className="text-xs uppercase tracking-widest text-[#6B5B57] font-medium mt-1">Arabica Beans</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-caramel">3 Tier</span>
                <span className="text-xs uppercase tracking-widest text-[#6B5B57] font-medium mt-1">Royal Service</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-3xl text-caramel">Est.</span>
                <span className="text-xs uppercase tracking-widest text-[#6B5B57] font-medium mt-1">2024</span>
              </div>
            </motion.div>

            {/* Elegant Call to Action */}
            <motion.div variants={fadeIn} className="pt-6">
              <a 
                href="#menu" 
                className="btn-primary inline-flex items-center group"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Explore Our Craft</span>
                <motion.span 
                  className="inline-block"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  →
                </motion.span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Collage (Spans 6 cols) */}
          <div className="lg:col-span-6 relative h-[500px] md:h-[600px] w-full mt-8 lg:mt-0">
            
            {/* Main Background Canvas Shadow / Border frame */}
            <div className="absolute top-4 left-4 right-4 bottom-4 border border-[#C58F58]/20 pointer-events-none z-0" />

            {/* Photo 1: Coffee Crafting (Back layer, offset left) */}
            <motion.div 
              initial={{ opacity: 0, x: -50, y: 50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="absolute left-0 top-12 w-[65%] h-[60%] overflow-hidden shadow-2xl border-4 border-white z-10 group"
            >
              <motion.img 
                variants={imageHover}
                whileHover="hover"
                src="https://images.unsplash.com/photo-1507133750040-4a8f57021571?q=80&w=1200&auto=format&fit=crop" 
                alt="Artisanal Espresso Preparation" 
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>

            {/* Photo 2: Afternoon Tea & Lounge (Front layer, offset right & bottom) */}
            <motion.div 
              initial={{ opacity: 0, x: 50, y: -50 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-0 bottom-6 w-[55%] h-[55%] overflow-hidden shadow-2xl border-4 border-white z-20 group"
            >
              <motion.img 
                variants={imageHover}
                whileHover="hover"
                src="https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=1200&auto=format&fit=crop" 
                alt="Sophisticated Social Lounge" 
                className="w-full h-full object-cover transition-all duration-700"
              />
            </motion.div>

            {/* Overlapping Glass Quote Card */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute left-6 bottom-16 md:bottom-24 z-30 max-w-[280px] p-6 glass-panel border border-[#C58F58]/30 shadow-lg text-left hidden sm:block"
            >
              <Sparkles className="text-caramel mb-2" size={20} strokeWidth={1.5} />
              <p className="font-serif italic text-sm text-[#1C1310] leading-relaxed">
                "An exquisite sanctuary where time slows down. The transition from morning ristretto to candlelit evening lounge is poetry in motion."
              </p>
              <p className="text-[10px] uppercase tracking-widest text-[#C58F58] font-bold mt-3">
                Manchester Good Food Guide
              </p>
            </motion.div>

            {/* Interactive Spinning Emblem */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="absolute right-4 top-4 z-30 w-24 h-24 hidden md:flex items-center justify-center pointer-events-none"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="w-full h-full relative"
              >
                {/* Curved circular text */}
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <path 
                    id="circlePath" 
                    d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" 
                    fill="transparent"
                  />
                  <text className="text-[7.5px] uppercase tracking-[0.25em] font-sans fill-[#1C1310] font-semibold">
                    <textPath xlinkHref="#circlePath">
                      AUTHENTIC SOUL • BRITISH STYLE • GRAND CAFFE •
                    </textPath>
                  </text>
                </svg>
                {/* Center dot/icon */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-caramel">
                  <Coffee size={16} />
                </div>
              </motion.div>
            </motion.div>

          </div>

        </div>

        {/* Sensory Values / Brand Pillars Section */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 pt-16 border-t border-[#C58F58]/15"
        >
          {/* Pillar 1 */}
          <motion.div variants={fadeIn} className="flex gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 bg-cream-secondary border border-[#C58F58]/20 flex items-center justify-center text-caramel group-hover:bg-[#1C1310] group-hover:text-cream transition-all duration-500">
              <Coffee size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#1C1310] mb-2 group-hover:text-caramel transition-colors">Wood-Roasted Craft</h3>
              <p className="text-sm text-[#6B5B57] font-light leading-relaxed">
                Our bespoke coffee blend is roasted slowly over select oak woods in Northern Italy, delivering a thick crema, low acidity, and notes of roasted cocoa.
              </p>
            </div>
          </motion.div>

          {/* Pillar 2 */}
          <motion.div variants={fadeIn} className="flex gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 bg-cream-secondary border border-[#C58F58]/20 flex items-center justify-center text-caramel group-hover:bg-[#1C1310] group-hover:text-cream transition-all duration-500">
              <Award size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#1C1310] mb-2 group-hover:text-caramel transition-colors">The Royal Standard</h3>
              <p className="text-sm text-[#6B5B57] font-light leading-relaxed">
                From our silver tier afternoon tea service to our curated tableside espresso rituals, every guest is welcomed with attentive, understated warmth.
              </p>
            </div>
          </motion.div>

          {/* Pillar 3 */}
          <motion.div variants={fadeIn} className="flex gap-4 group">
            <div className="flex-shrink-0 w-12 h-12 bg-cream-secondary border border-[#C58F58]/20 flex items-center justify-center text-caramel group-hover:bg-[#1C1310] group-hover:text-cream transition-all duration-500">
              <Compass size={20} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="font-serif text-xl text-[#1C1310] mb-2 group-hover:text-caramel transition-colors">A Local Sanctuary</h3>
              <p className="text-sm text-[#6B5B57] font-light leading-relaxed">
                Tucked inside a beautiful heritage structure in Walkden, we are an sanctuary designed for reading, long conversations, and moments of elegant solitude.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
