import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Sparkles, Volume2, VolumeX, Music, Wine, Coffee, Compass, ArrowRight, User, Award } from 'lucide-react';

// Mock audio tracking to simulate real lounge radio
const LOUNGE_TRACKS = [
  { title: "Velluto & Espresso (Live Lounge Session)", duration: "4:12", artist: "Walkden Jazz Quartet" },
  { title: "Cellar Acoustic (Late Night Solo)", duration: "3:45", artist: "Matteo Rossi" },
  { title: "Sip of Gold (Ambient Strings)", duration: "5:20", artist: "Chamber Harp Ensemble" }
];

const LiveEvents = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [audioProgress, setAudioProgress] = useState(35);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingName, setBookingName] = useState("");
  const [bookingGuests, setBookingGuests] = useState("2");
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Background floating particles for warm candlelit cellar atmosphere
  const [particles, setParticles] = useState([]);
  useEffect(() => {
    const generated = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(generated);
  }, []);

  // Simulate audio player progress bar
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setAudioProgress((prev) => {
          if (prev >= 100) {
            setCurrentTrackIndex((prevIndex) => (prevIndex + 1) % LOUNGE_TRACKS.length);
            return 0;
          }
          return prev + 0.5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const upcomingEvents = [
    {
      id: "jazz-fridays",
      date: "EVERY FRIDAY",
      time: "7:00 PM – 11:00 PM",
      title: "Jazz & Espresso Fridays",
      subtitle: "Smooth Saxophone & Specialty Coffee Pairings",
      icon: <Wine size={20} className="text-[#C58F58]" />,
      summary: "Settle into velvet seating for a curated evening where luxury caffeine meets high-tempo improvisation.",
      details: [
        "Live performance by the Walkden Jazz Quartet",
        "Espresso Martini tasting flights starting at £18",
        "Complimentary entry with standard seating",
        "Gourmet charcuterie and small plates available"
      ],
      ticketNo: "GC-2026-JAZZ",
      price: "Free Entry / Walk-ins Welcome",
      accent: "rgba(197, 143, 88, 0.4)"
    },
    {
      id: "acoustic-saturdays",
      date: "EVERY SATURDAY",
      time: "8:00 PM – LATE",
      title: "Acoustic Cellar Saturdays",
      subtitle: "Intimate Songwriters & Fireside Acoustic Acts",
      icon: <Coffee size={20} className="text-[#C58F58]" />,
      summary: "Descend into a candlelit atmosphere. Raw vocals, acoustic steel-strings, and premium artisanal drafts.",
      details: [
        "Features regional songwriters & acoustic storytellers",
        "Warm cellar acoustics with rustic sharing platters",
        "Bespoke hot cocoa & toasted marshmallow infusions",
        "VIP fire-pit booths available on request"
      ],
      ticketNo: "GC-2026-ACOUSTIC",
      price: "Free Entry / Walk-ins Welcome",
      accent: "rgba(224, 169, 109, 0.4)"
    },
    {
      id: "wine-tapas",
      date: "THURSDAY, JUNE 11",
      time: "7:30 PM – 10:30 PM",
      title: "Wine & Tapas Soirée",
      subtitle: "Sommelier Selections & Ambient Harp Recital",
      icon: <Compass size={20} className="text-[#C58F58]" />,
      summary: "An exclusive monthly gastronomic journey. Five exquisite Italian vintages paired meticulously with gourmet tapas.",
      details: [
        "Hosted by Guest Sommelier Francesca Moretti",
        "Live harp performance by Clarissa Bennett",
        "Five-course regional tasting flight included",
        "Extremely limited seating for 24 guests only"
      ],
      ticketNo: "GC-2026-WINE",
      price: "£45 / Call 0161 566 1537 to Book",
      accent: "rgba(164, 112, 61, 0.4)"
    }
  ];

  const handleBookTicket = (event) => {
    setSelectedEvent(event);
    setBookingSuccess(false);
  };

  const submitBooking = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => {
      setSelectedEvent(null);
      setBookingName("");
    }, 2500);
  };

  return (
    <section 
      id="events" 
      className="bg-lounge section-padding relative overflow-hidden"
      style={{ 
        backgroundColor: '#0C0807',
        color: '#F5ECE3',
        fontFamily: "'Outfit', sans-serif"
      }}
    >
      {/* Editorial Decorative Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep ambient radial glow behind header */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px]" 
          style={{
            background: 'radial-gradient(circle, rgba(197, 143, 88, 0.08) 0%, rgba(12, 8, 7, 0) 70%)',
            filter: 'blur(80px)',
          }}
        />
        
        {/* Soft side lights */}
        <div 
          className="absolute -right-40 top-1/3 w-[600px] h-[600px]" 
          style={{
            background: 'radial-gradient(circle, rgba(197, 143, 88, 0.04) 0%, rgba(12, 8, 7, 0) 70%)',
            filter: 'blur(100px)',
          }}
        />

        {/* Floating Candlelight Amber Particles */}
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: '#C58F58',
              opacity: 0.15,
            }}
            animate={{
              y: [0, -120, 0],
              x: [0, Math.sin(p.id) * 30, 0],
              opacity: [0.1, 0.4, 0.1]
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="container relative z-10">
        
        {/* Interactive Lounge Player & Vibe Header Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center border-b border-[rgba(197,143,88,0.15)] pb-6 mb-12 gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C58F58] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#B4A5A2] font-semibold">
              GRAND CAFFÈ CELLAR • NOW STREAMING LIVE VIBES
            </span>
          </div>
          
          {/* Audio Player Container */}
          <div className="glass-panel-dark px-5 py-2.5 flex items-center gap-4 rounded-none border border-[rgba(197,143,88,0.2)] max-w-sm w-full lg:w-auto">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-2 bg-[#C58F58] text-[#0C0807] hover:bg-[#A4703D] transition-colors rounded-none flex items-center justify-center"
              aria-label={isPlaying ? "Mute Lounge Radio" : "Play Lounge Radio"}
            >
              {isPlaying ? <Volume2 size={16} strokeWidth={2} /> : <VolumeX size={16} strokeWidth={2} />}
            </button>
            <div className="flex flex-col min-w-[150px] md:min-w-[180px]">
              <span className="text-[10px] tracking-widest text-[#C58F58] uppercase font-bold flex items-center gap-1">
                <Music size={10} /> {isPlaying ? "LIVE RADIO" : "MUTED"}
              </span>
              <span className="text-xs font-serif font-light text-[#F5ECE3] truncate w-40">
                {LOUNGE_TRACKS[currentTrackIndex].title}
              </span>
              {/* Progress bar */}
              <div className="w-full h-[2px] bg-[rgba(255,255,255,0.1)] mt-1.5 overflow-hidden">
                <div 
                  className="h-full bg-[#C58F58] transition-all duration-300"
                  style={{ width: `${audioProgress}%` }}
                />
              </div>
            </div>
            <div className="hidden sm:flex flex-col text-right text-[10px] text-[#B4A5A2] font-mono leading-none">
              <span>{isPlaying ? LOUNGE_TRACKS[currentTrackIndex].duration : "0:00"}</span>
              <span className="mt-1 font-sans">{LOUNGE_TRACKS[currentTrackIndex].artist}</span>
            </div>
          </div>
        </div>

        {/* Section Header */}
        <div className="editorial-header">
          <span className="editorial-subtitle">Live Lounge & Soirées</span>
          <h2 className="editorial-title text-[#F5ECE3]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Unwind in the Intimacy <br />of the Cellar
          </h2>
          <p className="max-w-[700px] text-center text-[#B4A5A2] mt-4 font-light leading-relaxed">
            As twilight settles over Walkden, our espresso machines hum a slower rhythm and the cellar turns candlelit. Experience curated musical sessions, fine wine tastings, and premium evening appetizers.
          </p>
          <div className="editorial-divider" />
        </div>

        {/* Events Grid (Ticket Stub Architecture) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
          {upcomingEvents.map((evt, idx) => {
            const isHovered = hoveredCard === evt.id;
            return (
              <motion.div
                key={evt.id}
                onMouseEnter={() => setHoveredCard(evt.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative flex flex-col justify-between glass-panel-dark p-6 transition-all duration-500 overflow-hidden cursor-pointer"
                style={{
                  border: isHovered 
                    ? '1px solid rgba(197, 143, 88, 0.45)' 
                    : '1px solid rgba(197, 143, 88, 0.12)',
                  background: isHovered 
                    ? 'linear-gradient(135deg, rgba(23, 17, 15, 0.9) 0%, rgba(12, 8, 7, 0.95) 100%)' 
                    : 'rgba(23, 17, 15, 0.75)',
                  boxShadow: isHovered 
                    ? `0 20px 40px rgba(197, 143, 88, 0.05), inset 0 0 20px ${evt.accent}` 
                    : '0 15px 30px rgba(0, 0, 0, 0.25)',
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: idx * 0.15 }}
              >
                {/* Dynamic gold beam highlight that moves across the card on hover */}
                {isHovered && (
                  <motion.div 
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle 180px at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(197, 143, 88, 0.12), transparent 80%)'
                    }}
                    onMouseMove={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = e.clientX - rect.left;
                      const y = e.clientY - rect.top;
                      e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
                      e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
                    }}
                  />
                )}

                {/* Ticket Top - Meta Details */}
                <div>
                  <div className="flex justify-between items-center border-b border-[rgba(197,143,88,0.15)] pb-4 mb-5">
                    <span className="font-mono text-xs tracking-widest text-[#C58F58] font-bold">
                      {evt.ticketNo}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B4A5A2] flex items-center gap-1.5">
                      <Sparkles size={11} className="text-[#C58F58]" /> WALKDEN EXCLUSIVE
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 border border-[#C58F58] text-[9px] font-bold tracking-[0.2em] uppercase text-[#C58F58] bg-[rgba(197,143,88,0.05)]">
                      {evt.date}
                    </span>
                    <span className="text-xs text-[#B4A5A2] flex items-center gap-1">
                      <Clock size={12} className="text-[#C58F58]" /> {evt.time}
                    </span>
                  </div>

                  <h3 
                    className="text-2xl font-normal text-[#F5ECE3] mt-2 mb-1 transition-colors duration-300"
                    style={{ 
                      fontFamily: "'Cormorant Garamond', Georgia, serif",
                      color: isHovered ? '#C58F58' : '#F5ECE3'
                    }}
                  >
                    {evt.title}
                  </h3>
                  <p className="text-[11px] uppercase tracking-widest text-[#B4A5A2] italic font-light mb-4">
                    {evt.subtitle}
                  </p>
                  
                  <p className="text-sm font-light text-[#B4A5A2] leading-relaxed mb-6">
                    {evt.summary}
                  </p>

                  {/* Perforated Ticket Divider Stub */}
                  <div className="relative my-6 flex items-center justify-between">
                    {/* Left Cutout */}
                    <div className="absolute -left-[33px] w-6 h-6 rounded-full bg-[#0C0807] border-r border-[rgba(197,143,88,0.15)] z-20" />
                    {/* Dotted Line */}
                    <div className="w-full border-t border-dashed border-[rgba(197,143,88,0.25)] h-[1px]" />
                    {/* Right Cutout */}
                    <div className="absolute -right-[33px] w-6 h-6 rounded-full bg-[#0C0807] border-l border-[rgba(197,143,88,0.15)] z-20" />
                  </div>

                  {/* Ticket Bottom - List Details */}
                  <div className="space-y-2 mt-2">
                    <span className="text-[10px] tracking-widest uppercase font-bold text-[#C58F58] block mb-2">
                      INCLUSIONS & EXPERIENCE:
                    </span>
                    {evt.details.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs font-light text-[#B4A5A2]">
                        <span className="mt-1 text-[#C58F58]">•</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="mt-8 pt-4 border-t border-[rgba(197,143,88,0.1)] flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] tracking-wider text-[#B4A5A2] uppercase">ADMISSION</span>
                    <span className="text-sm font-serif text-[#C58F58] font-medium">{evt.price}</span>
                  </div>
                  <a 
                    href="#social"
                    className="px-4 py-2 border border-[#C58F58] text-[10px] font-bold tracking-widest uppercase bg-transparent text-[#F5ECE3] hover:bg-[#C58F58] hover:text-[#0C0807] transition-all duration-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>FOLLOW US</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Curated Vibe Quote */}
        <div className="mt-20 text-center max-w-[800px] mx-auto border-t border-[rgba(197,143,88,0.1)] pt-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center"
          >
            <Award className="text-[#C58F58] mb-4" size={24} strokeWidth={1} />
            <p className="font-serif italic text-xl md:text-2xl text-[#EAD5C3] font-light">
              "We wanted to craft a space that behaves like a quiet secret. Where you can enjoy a world-class espresso at 10am, and watch a world-class jazz quartet with a vintage Barbera at 10pm."
            </p>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C58F58] mt-4 font-bold">
              — FOUNDER'S VISION
            </span>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default LiveEvents;
