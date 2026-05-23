import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const motionBase = motion;
import { Calendar, Clock, Users, User, Phone, Mail, Award, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';

const BookingForm = () => {
  const [bookingType, setBookingType] = useState('table'); // 'table' | 'tea' | 'lounge'
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    guests: '2',
    date: '',
    time: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [warnings, setWarnings] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [summaryData, setSummaryData] = useState(null);

  // Minimum date for calendar: today
  const getTodayString = () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  // Perform dynamic validation when date, time, or bookingType changes
  useEffect(() => {
    const validationErrors = {};
    const validationWarnings = {};

    if (!formData.date) return;

    const selectedDate = new Date(formData.date);
    const dayOfWeek = selectedDate.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDateTime = new Date(formData.date + 'T00:00:00');

    // Rule: Closed on Sundays
    if (dayOfWeek === 0) {
      validationErrors.date = "Grand Caffè is closed on Sundays. Please select Mon - Sat.";
    }

    // Rules for Italian Afternoon Tea
    if (bookingType === 'tea') {
      // Must be booked at least 24h in advance
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      if (selectedDateTime < tomorrow) {
        validationErrors.date = "Italian Afternoon Tea requires preparation and must be booked at least 24 hours in advance.";
      }

      // Check time constraints (2:00 PM to 4:00 PM)
      if (formData.time) {
        const [hours, minutes] = formData.time.split(':').map(Number);
        const timeDecimal = hours + minutes / 60;
        if (timeDecimal < 14.0 || timeDecimal > 16.0) {
          validationErrors.time = "Afternoon Tea is served exclusively between 2:00 PM and 4:00 PM.";
        }
      }

      validationWarnings.tea = "Note: Italian Afternoon Tea is prepared fresh to order. Cancellations or changes must be made 24h in advance.";
    }

    // Rules for Standard Table Reservation (8:00 AM to 4:00 PM)
    if (bookingType === 'table') {
      if (formData.time) {
        const [hours, minutes] = formData.time.split(':').map(Number);
        const timeDecimal = hours + minutes / 60;
        if (timeDecimal < 8.0 || timeDecimal > 15.5) {
          validationErrors.time = "Table reservations are available between 8:00 AM and 3:30 PM (Caffè closes at 4:00 PM).";
        }
      }
    }

    // Rules for Private Lounge Hire
    if (bookingType === 'lounge') {
      validationWarnings.lounge = "Our events director will contact you via email and phone within 12 hours to craft your tailored private hire menu & timings.";
    }

    setErrors(validationErrors);
    setWarnings(validationWarnings);
  }, [formData.date, formData.time, bookingType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check errors
    const finalErrors = { ...errors };
    if (!formData.name.trim()) finalErrors.name = "Name is required.";
    if (!formData.phone.trim()) finalErrors.phone = "Contact number is required.";
    if (!formData.email.trim()) finalErrors.email = "Email is required.";
    if (!formData.date) finalErrors.date = "Please select a date.";
    if (!formData.time) finalErrors.time = "Please select a time.";

    if (Object.keys(finalErrors).length > 0) {
      setErrors(finalErrors);
      // Scroll to first error
      return;
    }

    setIsSubmitting(true);

    // Simulate luxury API call with timeout
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setSummaryData({
        ...formData,
        bookingTypeName: 
          bookingType === 'table' ? 'Standard Table Reservation' :
          bookingType === 'tea' ? 'Italian Afternoon Tea (24h pre-booked)' :
          'Lounge Private Hire Experience'
      });
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      guests: '2',
      date: '',
      time: '',
      notes: ''
    });
    setErrors({});
    setWarnings({});
    setIsSubmitted(false);
    setSummaryData(null);
  };

  return (
    <section id="booking" className="section-padding bg-[#FDFBF7] relative overflow-hidden">
      {/* Decorative Warm Backdrops */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#C58F58]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#EAD5C3]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Editorial Heading */}
        <div className="editorial-header">
          <span className="editorial-subtitle">Reservations & Enquiries</span>
          <h2 className="editorial-title font-light">Secure Your Escape</h2>
          <p className="max-w-xl text-center text-[#6B5B57] mt-3 font-light">
            Whether a quiet morning espresso, an indulgent Italian Afternoon Tea, or an exclusive private evening lounge event, we welcome you.
          </p>
          <div className="editorial-divider" />
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start mt-8">
          
          {/* Information & Guidelines Panel */}
          <div className="lg:col-span-5 space-y-8 lg:pr-8">
            <div>
              <span className="font-sans text-xs font-semibold tracking-widest text-[#C58F58] uppercase">Experiences</span>
              <h3 className="font-serif text-3xl font-light text-[#1C1310] mt-2 mb-4">Italian Traditions</h3>
              <p className="text-sm text-[#6B5B57] leading-relaxed font-light">
                At Grand Caffè Walkden, every booking is treated with the precision of classic Italian hospitality. Discover our signature culinary experiences below.
              </p>
            </div>

            {/* Feature lists */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1C1310] flex items-center justify-center text-[#C58F58] shrink-0 shadow-md">
                  <Calendar size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#1C1310]">Reserve a Table</h4>
                  <p className="text-xs text-[#6B5B57] font-light mt-1">
                    Perfect for our everyday artisanal menu, morning pastries, and light savory bites. Available Monday to Saturday. Walk-ins always welcomed subject to availability.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1C1310] flex items-center justify-center text-[#C58F58] shrink-0 shadow-md">
                  <Award size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#1C1310]">Italian Afternoon Tea</h4>
                  <p className="text-xs text-[#6B5B57] font-light mt-1">
                    An exquisite collection of fresh cannoli, classic Italian pastries, handcrafted savory bites, and warm scones. Hand-paired with premium loose teas or standard-setting espresso. <strong className="text-[#C58F58] font-medium">Must be booked 24h in advance. Available Mon-Sat 2pm - 4pm.</strong>
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#1C1310] flex items-center justify-center text-[#C58F58] shrink-0 shadow-md">
                  <Sparkles size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#1C1310]">Lounge Private Hire</h4>
                  <p className="text-xs text-[#6B5B57] font-light mt-1">
                    Transform our elegant, low-lit warm lounge into your private retreat. Perfect for birthdays, family gatherings, or corporate dinners. Features custom grazing boards and exclusive Italian wine lists.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Contact Card */}
            <div className="p-6 border border-[#C58F58]/20 bg-[#F6F3EB] rounded-lg">
              <span className="font-sans text-[10px] tracking-widest text-[#B4A5A2] uppercase font-bold">Direct Assistance</span>
              <p className="text-xs text-[#6B5B57] font-light mt-2 leading-relaxed">
                Need a bespoke menu adjustment, have dietary allergies, or booking for a group larger than 8? Speak directly with our concierge team.
              </p>
              <a href="tel:01615661537" className="inline-flex items-center gap-2 mt-4 text-[#C58F58] hover:text-[#A4703D] font-sans text-xs font-semibold tracking-wider uppercase transition-colors">
                <Phone size={14} /> 0161 566 1537
              </a>
            </div>
          </div>

          {/* Form Panel */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 md:p-10 rounded-xl relative shadow-xl overflow-hidden border border-[#C58F58]/20">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motionBase.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                  >
                    {/* Booking Category Selector Tabs */}
                    <div className="space-y-3">
                      <label className="font-sans text-xs font-semibold tracking-wider uppercase text-[#1C1310]">Select Experience</label>
                      <div className="grid grid-cols-3 gap-2 md:gap-3">
                        <button
                          type="button"
                          onClick={() => setBookingType('table')}
                          className={`py-3 px-2 text-center transition-all duration-300 font-sans text-[11px] md:text-xs font-medium uppercase tracking-widest border ${
                            bookingType === 'table'
                              ? 'bg-[#1C1310] text-[#FDFBF7] border-[#C58F58]'
                              : 'bg-transparent text-[#6B5B57] border-[#C58F58]/20 hover:border-[#C58F58]'
                          }`}
                        >
                          Table
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingType('tea')}
                          className={`py-3 px-2 text-center transition-all duration-300 font-sans text-[11px] md:text-xs font-medium uppercase tracking-widest border ${
                            bookingType === 'tea'
                              ? 'bg-[#1C1310] text-[#FDFBF7] border-[#C58F58]'
                              : 'bg-transparent text-[#6B5B57] border-[#C58F58]/20 hover:border-[#C58F58]'
                          }`}
                        >
                          Afternoon Tea
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingType('lounge')}
                          className={`py-3 px-2 text-center transition-all duration-300 font-sans text-[11px] md:text-xs font-medium uppercase tracking-widest border ${
                            bookingType === 'lounge'
                              ? 'bg-[#1C1310] text-[#FDFBF7] border-[#C58F58]'
                              : 'bg-transparent text-[#6B5B57] border-[#C58F58]/20 hover:border-[#C58F58]'
                          }`}
                        >
                          Private Hire
                        </button>
                      </div>
                    </div>

                    {/* Basic Info Inputs */}
                    <div className="grid md:grid-cols-2 gap-6">
                      
                      {/* Name Input */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Full Name</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <User size={15} className="text-[#C58F58]/60 mr-2" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Alessandro Rossi"
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm placeholder-[#B4A5A2]/60"
                          />
                        </div>
                        {/* Animated Underline */}
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                        {errors.name && <span className="text-[10px] text-red-600 font-medium tracking-wide mt-1 block">{errors.name}</span>}
                      </div>

                      {/* Phone Input */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Contact Number</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <Phone size={15} className="text-[#C58F58]/60 mr-2" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="e.g. 07123 456789"
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm placeholder-[#B4A5A2]/60"
                          />
                        </div>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                        {errors.phone && <span className="text-[10px] text-red-600 font-medium tracking-wide mt-1 block">{errors.phone}</span>}
                      </div>

                      {/* Email Input */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Email Address</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <Mail size={15} className="text-[#C58F58]/60 mr-2" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="rossi@example.com"
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm placeholder-[#B4A5A2]/60"
                          />
                        </div>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                        {errors.email && <span className="text-[10px] text-red-600 font-medium tracking-wide mt-1 block">{errors.email}</span>}
                      </div>

                      {/* Guests Selector */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Guests</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <Users size={15} className="text-[#C58F58]/60 mr-2" />
                          <select
                            name="guests"
                            value={formData.guests}
                            onChange={handleChange}
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm cursor-pointer"
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                            <option value="5">5 Guests</option>
                            <option value="6">6 Guests</option>
                            <option value="7">7 Guests</option>
                            <option value="8">8 Guests</option>
                            <option value="large">9+ Guests (Call to Book)</option>
                          </select>
                        </div>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                      </div>
                    </div>

                    {/* Date and Time Selection */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Date Picker */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Date</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <Calendar size={15} className="text-[#C58F58]/60 mr-2" />
                          <input
                            type="date"
                            name="date"
                            min={getTodayString()}
                            value={formData.date}
                            onChange={handleChange}
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm cursor-pointer"
                          />
                        </div>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                        {errors.date && (
                          <div className="flex items-start gap-1.5 mt-2 text-red-600">
                            <AlertCircle size={12} className="shrink-0 mt-0.5" />
                            <span className="text-[10px] font-medium tracking-wide leading-tight">{errors.date}</span>
                          </div>
                        )}
                      </div>

                      {/* Time Picker */}
                      <div className="relative group">
                        <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">Preferred Time</label>
                        <div className="flex items-center border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                          <Clock size={15} className="text-[#C58F58]/60 mr-2" />
                          <input
                            type="time"
                            name="time"
                            value={formData.time}
                            onChange={handleChange}
                            className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm cursor-pointer"
                          />
                        </div>
                        <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                        {errors.time && (
                          <div className="flex items-start gap-1.5 mt-2 text-red-600">
                            <AlertCircle size={12} className="shrink-0 mt-0.5" />
                            <span className="text-[10px] font-medium tracking-wide leading-tight">{errors.time}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Special Notes / Description */}
                    <div className="relative group">
                      <label className="font-sans text-[10px] tracking-widest uppercase font-semibold text-[#6B5B57] block mb-1">
                        {bookingType === 'lounge' ? 'Private Event Details & Special Requests' : 'Dietary Requirements or Special Requests'}
                      </label>
                      <div className="border-b border-[#C58F58]/30 group-focus-within:border-transparent transition-colors duration-500 py-1">
                        <textarea
                          name="notes"
                          rows="2"
                          value={formData.notes}
                          onChange={handleChange}
                          placeholder={
                            bookingType === 'lounge' 
                              ? "e.g. 50th Birthday Party. Requesting custom wine list, grazing board for 15, and background live jazz options..."
                              : "e.g. Vegetarian, nut allergy, celebrating an anniversary..."
                          }
                          className="w-full bg-transparent border-none py-1 focus:outline-none text-[#1C1310] font-sans text-sm placeholder-[#B4A5A2]/60 resize-none"
                        />
                      </div>
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C58F58] scale-x-0 group-focus-within:scale-x-100 transition-transform duration-500 origin-left pointer-events-none" />
                    </div>

                    {/* Real-time warnings (dynamic banners) */}
                    <AnimatePresence>
                      {(warnings.tea || warnings.lounge) && (
                        <motionBase.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="p-4 bg-[#C58F58]/10 border border-[#C58F58]/20 flex items-start gap-2.5 rounded"
                        >
                          <Award size={16} className="text-[#C58F58] shrink-0 mt-0.5" />
                          <p className="text-[11px] text-[#A4703D] font-light leading-normal">
                            {bookingType === 'tea' ? warnings.tea : warnings.lounge}
                          </p>
                        </motionBase.div>
                      )}
                    </AnimatePresence>

                    {/* Submit Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting || Object.keys(errors).length > 0}
                        className={`w-full py-4 text-center font-sans font-medium text-xs tracking-[0.2em] uppercase border transition-all duration-500 relative overflow-hidden ${
                          Object.keys(errors).length > 0
                            ? 'bg-[#EAD5C3]/40 text-[#6B5B57]/50 border-[#EAD5C3]/20 cursor-not-allowed'
                            : 'bg-[#1C1310] text-[#FDFBF7] border-[#C58F58] hover:bg-[#C58F58] hover:text-[#1C1310] cursor-pointer'
                        }`}
                      >
                        <span>{isSubmitting ? 'Verifying Availability...' : 'Submit Request'}</span>
                      </button>
                    </div>

                  </motionBase.form>
                ) : (
                  // Success State View
                  <motionBase.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-16 h-16 bg-[#C58F58]/20 rounded-full flex items-center justify-center mx-auto text-[#C58F58]">
                      <CheckCircle size={36} className="strokeWidth={1.5}" />
                    </div>
                    
                    <div className="space-y-2">
                      <span className="font-sans text-[10px] tracking-widest text-[#C58F58] uppercase font-bold block">Reservation Request Sent</span>
                      <h3 className="font-serif text-3xl font-light text-[#1C1310]">Benvenuto, {summaryData?.name}!</h3>
                      <p className="text-xs text-[#6B5B57] max-w-md mx-auto font-light leading-relaxed">
                        We have received your enquiry. A premium digital ticket summary has been sent to <strong className="text-[#1C1310]">{summaryData?.email}</strong>. Our concierge will review table capacities and confirm your reservation shortly.
                      </p>
                    </div>

                    {/* Ticket Summary */}
                    <div className="max-w-md mx-auto p-6 bg-[#F6F3EB] border border-[#C58F58]/20 text-left space-y-4 rounded-lg relative overflow-hidden">
                      {/* Decorative elements */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-[#C58F58]/5 rounded-full blur-xl pointer-events-none" />
                      <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-white rounded-full" />
                      <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-white rounded-full" />
                      
                      <div className="flex justify-between items-center pb-3 border-b border-[#C58F58]/10">
                        <span className="font-serif font-semibold tracking-wider text-xs text-[#1C1310] uppercase">GRAND CAFFÈ WALKDEN</span>
                        <span className="font-sans text-[9px] tracking-wider text-[#C58F58] uppercase px-2 py-0.5 border border-[#C58F58] bg-[#FDFBF7]">Pending</span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs">
                        <div>
                          <span className="text-[10px] uppercase text-[#B4A5A2] tracking-wider font-medium">Experience</span>
                          <p className="font-serif font-bold text-[#1C1310] mt-0.5">{summaryData?.bookingTypeName}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-[#B4A5A2] tracking-wider font-medium">Guests</span>
                          <p className="font-sans font-medium text-[#1C1310] mt-0.5">{summaryData?.guests === 'large' ? '9+ Guests' : `${summaryData?.guests} Persons`}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-[#B4A5A2] tracking-wider font-medium">Requested Date</span>
                          <p className="font-sans font-medium text-[#1C1310] mt-0.5">{summaryData?.date}</p>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase text-[#B4A5A2] tracking-wider font-medium">Preferred Time</span>
                          <p className="font-sans font-medium text-[#1C1310] mt-0.5">{summaryData?.time}</p>
                        </div>
                      </div>

                      {summaryData?.notes && (
                        <div className="pt-3 border-t border-[#C58F58]/10 text-xs">
                          <span className="text-[10px] uppercase text-[#B4A5A2] tracking-wider font-medium">Notes</span>
                          <p className="font-sans text-[#6B5B57] italic mt-1 font-light leading-relaxed">"{summaryData?.notes}"</p>
                        </div>
                      )}
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={resetForm}
                        className="btn-secondary px-6 py-2.5 text-xs font-semibold tracking-widest text-[#1C1310] border border-[#1C1310] hover:bg-[#1C1310] hover:text-[#FDFBF7] transition-all duration-300"
                      >
                        New Enquiry
                      </button>
                    </div>
                  </motionBase.div>
                )}
              </AnimatePresence>
              
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default BookingForm;
