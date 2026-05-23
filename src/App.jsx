import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import LiveEvents from './components/LiveEvents';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[#FDFBF7] text-[#2B1F1D] min-h-screen font-sans selection:bg-[#C58F58] selection:text-[#1C1310] overflow-x-hidden">
      {/* 1. Global Navigation Bar */}
      <Navbar />

      {/* 2. Fullscreen Cinematic Hero Section */}
      <Hero />

      {/* 3. Heritage Narrative */}
      <About />

      {/* 4. Curated Menu Showcase */}
      <Menu />

      {/* 5. Live Lounge & Events */}
      <LiveEvents />

      {/* 6. Asymmetrical Gallery & Lightbox */}
      <Gallery />

      {/* 7. Guest Testimonials */}
      <Testimonials />

      {/* 8. Glassmorphic Reservation Form */}
      <BookingForm />

      {/* 9. Elegant Footer */}
      <Footer />
    </div>
  );
}

export default App;
