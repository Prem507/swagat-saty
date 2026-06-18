import React, { useEffect, useRef } from 'react';
import { MapPin, Star } from 'lucide-react';

const Hero = () => {
  const headlineRef = useRef(null);
  const subRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const els = [headlineRef.current, subRef.current, formRef.current];
    els.forEach((el, i) => {
      if (el) {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 200 + i * 180);
      }
    });
  }, []);

  const animBase = {
    opacity: 0,
    transform: 'translateY(40px)',
    transition: 'opacity 0.8s ease, transform 0.8s ease',
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=85')`,
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1B4D5C]/70 via-[#1B4D5C]/50 to-[#1B4D5C]/80" />
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto mt-16">
        {/* Location badge */}
        <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 text-sm text-white/90">
          <MapPin size={14} className="text-[#E0B060]" />
          <span>Goa, India</span>
          <span className="w-px h-3 bg-white/30" />
          <Star size={12} className="text-[#E0B060] fill-[#E0B060]" />
          <span>4.9 · 320+ Reviews</span>
        </div>

        <h1
          ref={headlineRef}
          style={animBase}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 tracking-tight"
        >
          Where Every Stay <br />
          <em className="not-italic text-[#E0B060]">Feels Like Home</em>
        </h1>

        <p
          ref={subRef}
          style={animBase}
          className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Experience authentic Indian hospitality at Swagat Stay — thoughtfully designed rooms,
          lush surroundings, and warmth that stays with you long after checkout.
        </p>

        {/* Booking Form */}
        <div
          ref={formRef}
          id="booking"
          style={animBase}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 sm:p-6 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs text-white/60 uppercase tracking-widest font-medium pl-1">
                Check In
              </label>
              <input
                type="date"
                className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#C9943A] focus:bg-white/20 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs text-white/60 uppercase tracking-widest font-medium pl-1">
                Check Out
              </label>
              <input
                type="date"
                className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 text-sm focus:outline-none focus:border-[#C9943A] focus:bg-white/20 transition-all"
              />
            </div>
            <div className="flex flex-col gap-1 text-left">
              <label className="text-xs text-white/60 uppercase tracking-widest font-medium pl-1">
                Guests
              </label>
              <select className="bg-white/15 border border-white/20 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9943A] focus:bg-white/20 transition-all appearance-none">
                <option value="1" className="text-black">1 Guest</option>
                <option value="2" className="text-black">2 Guests</option>
                <option value="3" className="text-black">3 Guests</option>
                <option value="4" className="text-black">4+ Guests</option>
              </select>
            </div>
          </div>
          <button className="mt-4 w-full bg-[#C9943A] hover:bg-[#B8832A] text-white font-semibold py-3.5 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-[#C9943A]/30 text-sm tracking-wide">
            Check Availability
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 text-xs tracking-widest animate-bounce">
        <span className="uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
