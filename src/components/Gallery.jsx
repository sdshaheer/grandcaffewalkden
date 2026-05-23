import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, ZoomIn, Eye, Sparkles, Compass } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    id: 1,
    title: "Artisanal Laminated Croissant",
    category: "ARTISANAL BAKES",
    description: "Multi-layered French pastry, hand-laminated with Normandy butter, baked to crispy golden perfection each morning.",
    url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1200&h=1600&q=85",
    aspect: "vertical", // Height offset representation
    gridClass: "lg:col-span-5 lg:row-span-2",
    mobileHeight: "450px",
    desktopHeight: "680px",
    offsetY: 40 // Pixel offset for premium parallax feeling
  },
  {
    id: 2,
    title: "Slow Steam Coffee Extraction",
    category: "STEAM INFUSIONS",
    description: "Siphon and drip brewing techniques that highlight delicate fruity notes and full-bodied aromatics of single-origin beans.",
    url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&h=900&q=85",
    aspect: "horizontal",
    gridClass: "lg:col-span-7",
    mobileHeight: "300px",
    desktopHeight: "360px",
    offsetY: 0
  },
  {
    id: 3,
    title: "The Velvet Parlour Corner",
    category: "LUXURIOUS INTERIORS",
    description: "Our signature mid-century seating corner draped in custom plush velvet, candle-lit, and perfect for reading or conversing.",
    url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&h=900&q=85",
    aspect: "horizontal",
    gridClass: "lg:col-span-6",
    mobileHeight: "320px",
    desktopHeight: "420px",
    offsetY: -20
  },
  {
    id: 4,
    title: "Heritage High Tea Ceremony",
    category: "ELEGANT TEA",
    description: "Classic tiered scone towers, freshly churned clotted cream, organic fruit preserves, and premium loose-leaf infusions served in porcelain.",
    url: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&h=1600&q=85",
    aspect: "vertical",
    gridClass: "lg:col-span-6 lg:row-span-2",
    mobileHeight: "450px",
    desktopHeight: "620px",
    offsetY: 20
  },
  {
    id: 5,
    title: "The Perfect Espresso Crema",
    category: "STEAM INFUSIONS",
    description: "A flawless pull of espresso displaying dense, hazelnut-hued tigerskin crema, capturing the essence of authentic Italian extraction.",
    url: "https://images.unsplash.com/photo-1510972527409-cef5e0f066e8?auto=format&fit=crop&w=1200&h=1600&q=85",
    aspect: "vertical",
    gridClass: "lg:col-span-4",
    mobileHeight: "350px",
    desktopHeight: "460px",
    offsetY: 0
  },
  {
    id: 6,
    title: "Curated Tapas & Late Cellar Vintages",
    category: "LUXURIOUS INTERIORS",
    description: "Bespoke charcuterie boards, pairing local cheeses with robust Barbera and Chianti, served under the dim glow of vintage sconces.",
    url: "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&h=900&q=85",
    aspect: "horizontal",
    gridClass: "lg:col-span-8",
    mobileHeight: "300px",
    desktopHeight: "440px",
    offsetY: -30
  }
];

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [hoveredImage, setHoveredImage] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [filterCategory, setFilterCategory] = useState("ALL");
  const lightboxRef = useRef(null);

  const categories = ["ALL", "ARTISANAL BAKES", "STEAM INFUSIONS", "LUXURIOUS INTERIORS", "ELEGANT TEA"];

  const filteredImages = filterCategory === "ALL" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === filterCategory);

  const openLightbox = (index) => {
    // Find absolute index inside GALLERY_IMAGES from filtered list
    const originalImage = filteredImages[index];
    const absoluteIndex = GALLERY_IMAGES.findIndex(img => img.id === originalImage.id);
    setLightboxIndex(absoluteIndex);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    setZoomLevel(1);
  };

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prev) => (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
    setZoomLevel(1);
  };

  const toggleZoom = (e) => {
    e.stopPropagation();
    setZoomLevel(prev => prev === 1 ? 1.7 : 1);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext(e);
      if (e.key === "ArrowLeft") handlePrev(e);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  return (
    <section 
      id="gallery" 
      className="bg-cream-secondary section-padding relative overflow-hidden"
      style={{ 
        backgroundColor: '#F6F3EB',
        color: '#1C1310',
        fontFamily: "'Outfit', sans-serif"
      }}
    >
      {/* Decorative floral watermark outline */}
      <div className="absolute top-10 right-10 opacity-[0.03] pointer-events-none select-none">
        <Compass size={400} strokeWidth={0.5} className="text-[#1C1310]" />
      </div>

      <div className="container relative z-10">
        
        {/* Editorial Header */}
        <div className="editorial-header mb-8">
          <span className="editorial-subtitle">The Editorial Lookbook</span>
          <h2 className="editorial-title text-[#1C1310]" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Visual Poetry & <br />Fine Details
          </h2>
          <p className="max-w-[650px] text-center text-[#6B5B57] mt-4 font-light leading-relaxed">
            Take a sensory journey through our curated moments: freshly laminated, buttery bakes, the delicate steam of pour-overs, elegant afternoon tea arrangements, and luxurious vintage interiors.
          </p>
          <div className="editorial-divider" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4 mb-16">
          {categories.map((cat) => {
            const isActive = filterCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className="px-4 py-2 text-[10px] md:text-xs font-bold tracking-widest uppercase relative transition-colors duration-300 focus:outline-none"
                style={{
                  color: isActive ? '#C58F58' : '#6B5B57',
                  backgroundColor: 'transparent',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {cat}
                {isActive && (
                  <motion.div 
                    layoutId="activeFilter"
                    className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#C58F58]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, index) => {
              const isHovered = hoveredImage === img.id;
              
              return (
                <motion.div
                  key={img.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onMouseEnter={() => setHoveredImage(img.id)}
                  onMouseLeave={() => setHoveredImage(null)}
                  onClick={() => openLightbox(index)}
                  className={`relative overflow-hidden cursor-pointer group ${img.gridClass}`}
                  style={{
                    height: img.mobileHeight,
                    // Apply different custom heights on desktop to create asymmetry
                    // Standard desktop layouts override with style blocks
                    maxHeight: '100%',
                  }}
                >
                  {/* Outer Wrapper with internal shadow & custom borders */}
                  <div 
                    className="w-full h-full relative transition-transform duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1) overflow-hidden"
                    style={{
                      transform: isHovered ? 'scale(1.03)' : 'scale(1)',
                      border: '1px solid rgba(197, 143, 88, 0.15)',
                    }}
                  >
                    {/* The Image itself with delicate slow zoom */}
                    <motion.div 
                      className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-all duration-[1200ms] ease-out"
                      style={{ 
                        backgroundImage: `url(${img.url})`,
                        transform: isHovered ? 'scale(1.08)' : 'scale(1)'
                      }}
                    />

                    {/* Premium Dark Overlay Mask */}
                    <div 
                      className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
                      style={{
                        background: 'linear-gradient(to top, rgba(28, 19, 16, 0.85) 0%, rgba(28, 19, 16, 0.2) 60%, rgba(28, 19, 16, 0.05) 100%)',
                        opacity: isHovered ? 0.95 : 0.45
                      }}
                    />

                    {/* Artistic corner highlights */}
                    <div className="absolute inset-3 border border-[rgba(253,251,247,0.15)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                    {/* Category Label (Always visible top left, premium float) */}
                    <div className="absolute top-5 left-5 z-10 flex items-center gap-1.5 bg-[rgba(28,19,16,0.7)] px-3 py-1.5 border border-[rgba(197,143,88,0.25)] backdrop-blur-sm">
                      <Sparkles size={10} className="text-[#C58F58]" />
                      <span className="text-[9px] font-bold tracking-[0.25em] text-[#FDFBF7] uppercase font-sans">
                        {img.category}
                      </span>
                    </div>

                    {/* Floating Info Overlay (Bottom, reveals smoothly) */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col justify-end">
                      {/* Interactive Eye / Reveal badge */}
                      <motion.div 
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 15 }}
                        transition={{ duration: 0.4, delay: 0.05 }}
                        className="flex items-center gap-2 mb-2 text-[#C58F58]"
                      >
                        <Eye size={14} />
                        <span className="text-[9px] font-bold tracking-widest uppercase">VIEW IN LIGHTBOX</span>
                      </motion.div>

                      <h3 
                        className="text-xl md:text-2xl font-serif text-[#FDFBF7] font-light leading-tight transition-colors duration-300"
                        style={{ color: isHovered ? '#C58F58' : '#FDFBF7' }}
                      >
                        {img.title}
                      </h3>

                      {/* Expandable text description */}
                      <div 
                        className="overflow-hidden transition-all duration-500 ease-in-out"
                        style={{ 
                          maxHeight: isHovered ? '100px' : '0px',
                          opacity: isHovered ? 1 : 0,
                          marginTop: isHovered ? '8px' : '0px'
                        }}
                      >
                        <p className="text-xs font-light text-[#B4A5A2] leading-relaxed">
                          {img.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[rgba(12,8,7,0.98)] flex flex-col justify-between"
            onClick={closeLightbox}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            {/* Lightbox Header Controls */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[rgba(255,255,255,0.06)] relative z-20 bg-[#0C0807]">
              <div className="flex flex-col">
                <span className="text-[9px] font-bold tracking-[0.3em] text-[#C58F58] uppercase">
                  LOOKBOOK GALLERY
                </span>
                <span className="font-serif text-sm text-[#F5ECE3] font-light">
                  Image {lightboxIndex + 1} of {GALLERY_IMAGES.length}
                </span>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleZoom}
                  className="p-2 border border-[rgba(255,255,255,0.1)] text-[#B4A5A2] hover:text-[#F5ECE3] hover:border-[#C58F58] bg-[rgba(255,255,255,0.02)] transition-all cursor-pointer"
                  aria-label="Toggle zoom scale"
                >
                  <ZoomIn size={18} />
                </button>
                <button
                  onClick={closeLightbox}
                  className="p-2 border border-[rgba(255,255,255,0.1)] text-[#B4A5A2] hover:text-[#C58F58] hover:border-[#C58F58] bg-[rgba(255,255,255,0.02)] transition-all cursor-pointer"
                  aria-label="Close Lightbox"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Main Stage Area */}
            <div className="flex-1 flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8 relative overflow-hidden">
              
              {/* Left arrow trigger (Desktop) */}
              <button 
                onClick={handlePrev}
                className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 p-3 border border-[rgba(255,255,255,0.1)] text-[#B4A5A2] hover:text-[#C58F58] hover:border-[#C58F58] bg-[rgba(28,19,16,0.7)] backdrop-blur-md transition-all cursor-pointer z-20"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Central Premium Image Frame */}
              <div 
                className="flex-1 max-w-[850px] max-h-[60vh] md:max-h-[70vh] flex items-center justify-center relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={lightboxIndex}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.4 }}
                    className="relative cursor-grab active:cursor-grabbing w-full h-full flex items-center justify-center"
                  >
                    <motion.img 
                      src={GALLERY_IMAGES[lightboxIndex].url} 
                      alt={GALLERY_IMAGES[lightboxIndex].title}
                      className="max-w-full max-h-full object-contain pointer-events-none border border-[rgba(197,143,88,0.25)] shadow-2xl transition-transform duration-300"
                      style={{ 
                        transform: `scale(${zoomLevel})`,
                      }}
                      drag
                      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                      dragElastic={0.15}
                      onDragEnd={(e, info) => {
                        if (info.offset.x > 100) handlePrev(e);
                        else if (info.offset.x < -100) handleNext(e);
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right arrow trigger (Desktop) */}
              <button 
                onClick={handleNext}
                className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 p-3 border border-[rgba(255,255,255,0.1)] text-[#B4A5A2] hover:text-[#C58F58] hover:border-[#C58F58] bg-[rgba(28,19,16,0.7)] backdrop-blur-md transition-all cursor-pointer z-20"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>

              {/* Sidebar Editorial Information Pane */}
              <div 
                className="w-full md:w-[320px] glass-panel-dark p-6 border border-[rgba(197,143,88,0.18)] z-10 flex flex-col justify-between self-stretch md:self-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div>
                  <span className="px-2.5 py-0.5 border border-[#C58F58] text-[8px] font-bold tracking-[0.2em] uppercase text-[#C58F58] bg-[rgba(197,143,88,0.05)] inline-block mb-3">
                    {GALLERY_IMAGES[lightboxIndex].category}
                  </span>
                  
                  <h4 className="font-serif text-2xl text-[#F5ECE3] font-light mb-3 leading-snug">
                    {GALLERY_IMAGES[lightboxIndex].title}
                  </h4>
                  
                  <p className="text-xs text-[#B4A5A2] leading-relaxed font-light mb-6">
                    {GALLERY_IMAGES[lightboxIndex].description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex justify-between items-center text-[10px] text-[#B4A5A2] uppercase tracking-wider font-mono">
                  <span>EXPOSURE: SPOTLIGHT</span>
                  <span>GC-STUDIOS</span>
                </div>
              </div>
            </div>

            {/* Mobile swipe and toggle indicators + bottom carousel */}
            <div className="bg-[#0C0807] border-t border-[rgba(255,255,255,0.05)] p-4 flex flex-col items-center gap-3 relative z-20">
              {/* Carousel Thumbnails */}
              <div className="flex items-center gap-2 max-w-full overflow-x-auto pb-1.5 scrollbar-thin">
                {GALLERY_IMAGES.map((img, idx) => (
                  <button
                    key={img.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(idx);
                      setZoomLevel(1);
                    }}
                    className="w-12 h-12 overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer"
                    style={{
                      borderColor: lightboxIndex === idx ? '#C58F58' : 'rgba(255,255,255,0.1)',
                      opacity: lightboxIndex === idx ? 1 : 0.4
                    }}
                  >
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              
              <span className="text-[9px] uppercase tracking-widest text-[#B4A5A2] block sm:hidden">
                Swipe image left/right or tap arrows to navigate
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
