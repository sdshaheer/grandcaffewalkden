import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Compass, Sparkles, Clock, Calendar, ShieldCheck, Heart } from 'lucide-react';

const Menu = () => {
  const [activeTab, setActiveTab] = useState('Breakfast');

  const tabs = [
    { id: 'Breakfast', label: 'Breakfast', time: '8:00 AM - 11:30 AM' },
    { id: 'Brunch', label: 'Brunch', time: '11:30 AM - 3:00 PM' },
    { id: 'Lunch', label: 'Lunch', time: '12:00 PM - 4:00 PM' },
    { id: 'AfternoonTea', label: 'Italian Afternoon Tea', time: 'Served Daily - Booking Required' },
    { id: 'Drinks', label: 'Signature Drinks', time: 'All Day' }
  ];

  const menuData = {
    Breakfast: [
      {
        name: 'Signature Eggs Benedict',
        price: '£11.50',
        ingredients: 'Toasted artisan brioche, poached organic eggs, cured Parma ham, velvety hollandaise sauce, and micro-chives.',
        dietary: 'Gluten-Free Option Available'
      },
      {
        name: 'Truffled Scrambled Eggs',
        price: '£10.90',
        ingredients: 'Creamy slow-scrambled organic eggs infused with white truffle oil, served on sourdough toast with shaved aged parmesan.',
        dietary: 'Vegetarian'
      },
      {
        name: 'Pistachio Croissant & Caffè',
        price: '£6.50',
        ingredients: 'Freshly baked twice-baked croissant filled with sweet Sicilian pistachio cream, served alongside a single-origin wood-roasted espresso.',
        dietary: 'Nuts'
      },
      {
        name: 'Smoked Salmon & Herbed Ricotta',
        price: '£12.20',
        ingredients: 'Scottish oak-smoked salmon, organic poached eggs, whipped herbed ricotta, wilted spinach, on thick-cut toasted sourdough.',
        dietary: ''
      }
    ],
    Brunch: [
      {
        name: 'Avocado & Whipped Feta',
        price: '£9.80',
        ingredients: 'Smashed Haas avocado, creamy whipped Greek feta, toasted pumpkin seeds, chilli flakes, fresh micro-greens, on rustic sourdough.',
        dietary: 'Vegetarian'
      },
      {
        name: 'Brioche French Toast',
        price: '£10.50',
        ingredients: 'Thick-cut caramelized artisan brioche, macerated spring berries, house salted caramel drizzle, and double-vanilla mascarpone whip.',
        dietary: 'Vegetarian'
      },
      {
        name: 'Serrano & Poached Eggs',
        price: '£11.80',
        ingredients: 'Crispy air-dried Serrano ham, poached organic farm eggs, heirloom cherry tomatoes, fresh salsa verde, on a toasted english muffin.',
        dietary: ''
      },
      {
        name: 'Wild Mushroom Bruschetta',
        price: '£10.20',
        ingredients: 'Pan-sauteed wild forest mushrooms in garlic butter, fresh tarragon, creamy melted taleggio cheese, served on rustic toasted Italian bread.',
        dietary: 'Vegetarian'
      }
    ],
    Lunch: [
      {
        name: 'Tuscan Chicken Panino',
        price: '£10.90',
        ingredients: 'Grilled organic chicken breast, sun-dried tomato pesto, melted buffalo mozzarella, wild rocket, inside a warm, pressed ciabatta.',
        dietary: ''
      },
      {
        name: 'Grand Caffè Caesar Salad',
        price: '£12.50',
        ingredients: 'Crisp baby romaine lettuce, wood-fired chicken, crispy pancetta, sourdough croutons, aged pecorino shavings, and our signature Caesar dressing.',
        dietary: ''
      },
      {
        name: 'Bresaola & Rocket Piadina',
        price: '£11.20',
        ingredients: 'Warm traditional Italian flatbread folded with cured beef bresaola, baby rocket leaves, shaved parmesan, and a drizzle of organic extra virgin olive oil.',
        dietary: ''
      },
      {
        name: 'Fig & Gorgonzola Tartlet',
        price: '£9.50',
        ingredients: 'Sweet caramelized black mission figs, creamy gorgonzola dolce cheese, fresh thyme leaves, in a flaky, buttery pastry shell.',
        dietary: 'Vegetarian'
      }
    ],
    AfternoonTea: [
      {
        name: 'The Grand Royal Afternoon Tea (For Two)',
        price: '£32.00',
        ingredients: 'An opulent 3-tiered journey featuring curated finger sandwiches, freshly baked rosemary scones with clotted cream & fig jam, and boutique Italian pastries. Served with bottomless loose-leaf tea.',
        dietary: 'Signature Experience'
      },
      {
        name: 'Solo Royal Afternoon Tea',
        price: '£18.00',
        ingredients: 'Our complete iconic tiered selection scaled perfectly for a single guest. Indulge in Italian-British sensory fusion at your own pace.',
        dietary: 'Indulgent'
      },
      {
        name: 'Prosecco Afternoon Tea (For Two)',
        price: '£44.00',
        ingredients: 'Our classic Grand Royal three-tiered tea selection, paired with two chilled glasses of premium Prosecco Superiore DOCG Valdobbiadene.',
        dietary: 'Includes Prosecco'
      }
    ],
    Drinks: [
      {
        name: 'Walkden Espresso Martini',
        price: '£9.50',
        ingredients: 'House oak-roasted double espresso, premium wheat vodka, craft coffee liqueur, Madagascar vanilla bean syrup, shaken over dry ice.',
        dietary: 'Alcoholic'
      },
      {
        name: 'Toasted Caramel Caffè Latte',
        price: '£4.80',
        ingredients: 'Double shot of wood-roasted ristretto, velvety steamed micro-foam milk, house-made salted caramel syrup, completed with a caramelized sugar crust.',
        dietary: 'Sweet'
      },
      {
        name: 'Caffè Shakerato',
        price: '£5.20',
        ingredients: 'A refined Italian classic: double espresso vigorously shaken with ice cubes and organic demerara sugar syrup until frothy, served in a chilled coupe.',
        dietary: 'Vegan'
      },
      {
        name: 'Pistachio Affogato',
        price: '£5.80',
        ingredients: 'A rich scoop of artisanal Sicilian pistachio gelato, drowned tableside in a hot, double shot of wood-roasted espresso, sprinkled with crushed pistachios.',
        dietary: 'Nuts / Vegetarian'
      }
    ]
  };

  // Animation variants for tab content switch
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="menu" className="section-padding bg-[#1C1310] relative text-[#F5ECE3] overflow-hidden">
      {/* Decorative vector meshes */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-caramel/5 opacity-40 blur-3xl pointer-events-none -ml-48 -mt-48" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-lounge/80 opacity-60 blur-3xl pointer-events-none -mr-48 -mb-48" />

      <div className="container relative z-10">
        
        {/* Editorial Title */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="editorial-header mb-12 flex flex-col items-center"
        >
          <span className="editorial-subtitle text-caramel">The Culinary Anthology</span>
          <h2 className="editorial-title font-serif text-cream text-center tracking-tight">
            Curated Flavors, <span className="italic font-normal text-caramel">Crafted Memories</span>
          </h2>
          <p className="text-[#B4A5A2] text-sm md:text-base font-light tracking-wide max-w-xl text-center mt-2">
            Every dish is an artisan creation. From organic farm eggs to direct-import Italian cheeses, we curate ingredients with uncompromising standards.
          </p>
          <div className="editorial-divider bg-caramel mt-6" />
        </motion.div>

        {/* Dynamic Navigation/Tab Selector */}
        <div className="flex flex-col items-center mb-16">
          <div className="flex flex-wrap justify-center gap-2 md:gap-4 p-2 bg-[#0C0807] rounded-full border border-caramel/10 max-w-full overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 md:px-6 py-2.5 rounded-full font-sans text-xs tracking-widest uppercase font-medium transition-all duration-500 cursor-pointer whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-caramel text-espresso shadow-[0_10px_20px_rgba(197,143,88,0.15)] font-semibold'
                    : 'text-[#B4A5A2] hover:text-cream hover:bg-[#17110F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          {/* Active Tab Time indicator */}
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1.5 mt-4 text-[#B4A5A2] text-xs font-light tracking-widest uppercase"
          >
            <Clock size={12} className="text-caramel" />
            <span>{tabs.find(t => t.id === activeTab)?.time}</span>
          </motion.div>
        </div>

        {/* Tab Content Panels */}
        <div className="min-h-[450px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial="hidden"
              animate="visible"
              exit="hidden"
              variants={containerVariants}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
            >
              
              {/* Left Column: Menu Items list (Spans 7 columns on desktop) */}
              <div className={`lg:col-span-7 space-y-6 ${activeTab === 'AfternoonTea' ? 'hidden' : 'block'}`}>
                {menuData[activeTab]?.map((item, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="relative group p-4 -mx-4 hover:bg-[#17110F] transition-all duration-500 rounded-lg overflow-hidden border border-transparent hover:border-caramel/10"
                  >
                    {/* Growth Line Tracer (dynamic hover effect) */}
                    <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-caramel/30 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-center" />
                    
                    <div className="flex justify-between items-baseline gap-4 mb-2">
                      {/* Name of item */}
                      <h3 className="font-serif text-lg md:text-xl text-cream tracking-wide group-hover:text-caramel transition-colors duration-300">
                        {item.name}
                      </h3>
                      {/* Decorative dots connector */}
                      <div className="flex-grow border-b border-dotted border-caramel/15 mx-2 h-0 group-hover:border-caramel/30 transition-colors" />
                      {/* Price (price tag shift) */}
                      <span className="font-sans font-medium text-caramel text-base md:text-lg group-hover:translate-x-[-4px] transition-transform duration-300">
                        {item.price}
                      </span>
                    </div>

                    <div className="flex justify-between items-start gap-4">
                      {/* Ingredients description */}
                      <p className="text-[#B4A5A2] text-sm font-light leading-relaxed max-w-[85%]">
                        {item.ingredients}
                      </p>
                      {/* Dietary label */}
                      {item.dietary && (
                        <span className="text-[9px] uppercase tracking-widest text-caramel/60 font-semibold px-2 py-0.5 border border-caramel/20 rounded">
                          {item.dietary}
                        </span>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Special Right Column: Featured Item Card for standard food tabs */}
              {activeTab !== 'AfternoonTea' && (
                <motion.div 
                  variants={itemVariants}
                  className="lg:col-span-5 relative hidden lg:block"
                >
                  <div className="p-8 rounded-lg glass-panel-dark border border-caramel/10 text-center flex flex-col items-center gap-6">
                    <div className="w-16 h-16 rounded-full bg-caramel/10 border border-caramel/30 flex items-center justify-center text-caramel">
                      <Coffee size={28} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-caramel font-semibold">Chef's Curated Feature</span>
                    <h4 className="font-serif text-2xl text-cream">Tableside Coffee Ritual</h4>
                    <p className="text-sm font-light text-[#B4A5A2] leading-relaxed">
                      Elevate your breakfast or brunch with our legendary siphon or pour-over table rituals. Made with single-origin beans sourced directly from family plantations in Tuscany and roasted locally.
                    </p>
                    <div className="h-[1px] w-12 bg-caramel/20" />
                    <span className="font-sans text-xs tracking-widest uppercase text-cream/70 flex items-center gap-1.5">
                      <Compass size={12} className="text-caramel" />
                      Sourced Responsibly
                    </span>
                  </div>
                </motion.div>
              )}

              {/* ---------------------------------------------------- */}
              {/* SPECIAL FULL-WIDTH ITALIAN AFTERNOON TEA DISPLAY */}
              {/* ---------------------------------------------------- */}
              {activeTab === 'AfternoonTea' && (
                <div className="lg:col-span-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch w-full">
                  
                  {/* Left Side: Sensory Journey Premium Card (Lounge Dark aesthetic) */}
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="lg:col-span-7 rounded-xl p-8 md:p-10 glass-panel-dark border border-caramel/20 shadow-2xl relative overflow-hidden flex flex-col justify-between"
                  >
                    {/* Top elegant badge */}
                    <div className="absolute top-0 right-0 bg-caramel text-espresso px-4 py-1.5 font-sans font-semibold text-[9px] uppercase tracking-widest rounded-bl-lg">
                      Signature Experience
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-center gap-2 text-caramel">
                        <Sparkles size={18} />
                        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold">A Sensory Masterpiece</span>
                      </div>
                      
                      <h3 className="font-serif text-3xl md:text-4xl text-cream font-light leading-tight">
                        The Grand Royal <br />
                        <span className="italic text-caramel font-normal">Afternoon Tea Service</span>
                      </h3>
                      
                      <p className="text-[#B4A5A2] text-sm md:text-base font-light leading-relaxed max-w-xl">
                        An opulent fusion of classic British tea tradition and authentic Italian culinary sophistication, beautifully presented on a bespoke, silver three-tiered stand. Designed for two to share.
                      </p>

                      <div className="border-t border-caramel/15 my-6 pt-6 space-y-6">
                        <h4 className="font-sans text-xs uppercase tracking-widest text-caramel font-bold">The Three-Tiered Journey</h4>
                        
                        {/* Tier I */}
                        <div className="space-y-1">
                          <h5 className="font-serif text-lg text-cream flex items-center gap-2">
                            <span className="text-xs text-caramel font-sans">I.</span> 
                            The Savory Symphony
                          </h5>
                          <p className="text-xs text-[#B4A5A2] pl-5 font-light leading-relaxed">
                            Cured Beef Bresaola with wild rocket and truffle oil; Smoked Salmon & Herbed Mascarpone brioche buns; Cucumber and mint mousse fingers.
                          </p>
                        </div>

                        {/* Tier II */}
                        <div className="space-y-1">
                          <h5 className="font-serif text-lg text-cream flex items-center gap-2">
                            <span className="text-xs text-caramel font-sans">II.</span> 
                            Freshly Baked Pastry Crafts
                          </h5>
                          <p className="text-xs text-[#B4A5A2] pl-5 font-light leading-relaxed">
                            Warm rosemary & buttermilk scones served alongside imported Devonshire clotted cream, house-made Sicilian fig jam, and wild strawberry preserve.
                          </p>
                        </div>

                        {/* Tier III */}
                        <div className="space-y-1">
                          <h5 className="font-serif text-lg text-cream flex items-center gap-2">
                            <span className="text-xs text-caramel font-sans">III.</span> 
                            Pasticceria Dolce (Sweet Finale)
                          </h5>
                          <p className="text-xs text-[#B4A5A2] pl-5 font-light leading-relaxed">
                            Mini crispy Sicilian Cannoli filled with sweet ricotta; Coffee-infused Tiramisu Choux pastries; Zesty Lemon Amaretti tartlets.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-caramel/15 pt-6 mt-6 flex flex-wrap items-center justify-between gap-4">
                      <div className="text-xs text-[#B4A5A2] font-light flex items-center gap-2">
                        <Clock size={14} className="text-caramel" />
                        <span>Available daily: 12:00 PM - 4:00 PM (Requires 24h notice)</span>
                      </div>
                      <div className="text-xs text-[#B4A5A2] font-light flex items-center gap-2">
                        <Heart size={14} className="text-caramel" />
                        <span>Vegetarian & Gluten-Free menus available</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Right Side: Options & Reservation Booking Block */}
                  <motion.div 
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="lg:col-span-5 flex flex-col gap-6 justify-between"
                  >
                    
                    {/* Companion afternoon tea pricing packages */}
                    <div className="p-6 md:p-8 rounded-xl bg-[#0C0807] border border-caramel/15 space-y-4">
                      <h4 className="font-serif text-xl text-cream tracking-wide">Select Your Experience</h4>
                      
                      {menuData.AfternoonTea.map((option, keyId) => (
                        <div 
                          key={keyId}
                          className="p-4 rounded-lg bg-[#17110F] border border-caramel/5 hover:border-caramel/20 transition-all duration-300 flex justify-between items-center gap-4 cursor-pointer group"
                        >
                          <div>
                            <span className="font-serif text-base text-cream group-hover:text-caramel transition-colors">{option.name}</span>
                            <p className="text-[10px] text-[#B4A5A2] font-light mt-1">Includes bottomless organic tea & coffees</p>
                          </div>
                          <span className="font-sans font-semibold text-caramel text-base md:text-lg whitespace-nowrap">{option.price}</span>
                        </div>
                      ))}
                    </div>

                    {/* Booking Reservation Card */}
                    <div className="p-6 md:p-8 rounded-xl bg-gradient-to-b from-[#17110F] to-[#0C0807] border border-[#C58F58]/30 flex flex-col gap-6 text-center items-center shadow-lg relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-caramel to-transparent" />
                      
                      <Calendar className="text-caramel" size={28} strokeWidth={1.5} />
                      
                      <div className="space-y-1">
                        <h4 className="font-serif text-xl text-cream">Reserve Your Journey</h4>
                        <p className="text-xs text-[#B4A5A2] font-light max-w-[280px]">
                          Afternoon tea services require reservation at least 24 hours in advance to curate your artisanal menu.
                        </p>
                      </div>

                      <a 
                        href="#booking"
                        onClick={(e) => {
                          e.preventDefault();
                          document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="btn-primary-light w-full inline-flex items-center justify-center gap-2 group cursor-pointer"
                      >
                        <span>Book A Table Now</span>
                        <motion.span 
                          className="inline-block"
                          animate={{ x: [0, 4, 0] }}
                          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                        >
                          →
                        </motion.span>
                      </a>

                      <span className="text-[10px] text-caramel/60 uppercase tracking-widest font-semibold flex items-center gap-1.5">
                        <ShieldCheck size={12} />
                        No Booking Fees • Instant Confirmation
                      </span>
                    </div>

                  </motion.div>

                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom dietary notation info */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-center mt-16 pt-8 border-t border-caramel/10 text-xs text-[#B4A5A2] gap-4 text-center md:text-left font-light"
        >
          <span>If you have severe food allergies, please inform our team before ordering. All menu prices are inclusive of VAT.</span>
          <span className="flex items-center gap-1.5 uppercase tracking-wider text-caramel/80 font-medium">
            <Compass size={12} /> Hand-Crafted Daily in Walkden
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default Menu;
