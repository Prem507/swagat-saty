import React, { useEffect, useRef } from 'react';
import { Phone, Mail } from 'lucide-react';

const CTA = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => { if (ref.current) observer.unobserve(ref.current); };
  }, []);

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden bg-[#1B4D5C]"
    >
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9943A]/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#2A6B7C]/30 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />

      <div ref={ref} className="reveal relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <span className="text-[#E0B060] text-xs uppercase tracking-[0.3em] font-semibold">
          Ready to Visit?
        </span>
        <h2 className="font-display text-4xl md:text-6xl font-bold text-white mt-4 mb-6 leading-tight">
          Your Perfect Stay <br className="hidden sm:block" />
          <em className="not-italic text-[#E0B060]">Awaits You</em>
        </h2>
        <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
          Whether you're planning a weekend escape or an extended retreat, we'd love to
          host you. Reach out and we'll take care of the rest.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-2 bg-[#C9943A] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#B8832A] transition-all duration-300 hover:shadow-xl hover:shadow-[#C9943A]/30 text-base"
          >
            Reserve Your Room
          </a>
          <a
            href="tel:+919876543210"
            className="inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 text-base backdrop-blur-sm"
          >
            <Phone size={18} />
            Call Us
          </a>
        </div>

        {/* Contact details */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/50 text-sm">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 hover:text-[#E0B060] transition-colors"
          >
            <Phone size={14} />
            +91 98765 43210
          </a>
          <span className="hidden sm:block w-px h-4 bg-white/20" />
          <a
            href="mailto:hello@swagaystay.in"
            className="flex items-center gap-2 hover:text-[#E0B060] transition-colors"
          >
            <Mail size={14} />
            hello@swagatstay.in
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;
