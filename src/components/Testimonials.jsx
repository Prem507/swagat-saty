import React, { useEffect, useRef, useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    location: 'Mumbai',
    rating: 5,
    text: 'Swagat Stay exceeded every expectation. The staff remembered our anniversary and surprised us with flowers and sweets. The kind of hospitality you only read about.',
    avatar: 'PS',
    stayType: 'Heritage Suite · 3 nights',
  },
  {
    name: 'Arjun Mehta',
    location: 'Bengaluru',
    rating: 5,
    text: "I travel for work constantly and I'm very particular about where I stay. Swagat Stay is the only place I've returned to three times. Clean, quiet, and genuinely warm.",
    avatar: 'AM',
    stayType: 'Garden View Room · 1 week',
  },
  {
    name: 'Sunita & Ravi Nair',
    location: 'Kochi',
    rating: 5,
    text: "Our family of four stayed in the Courtyard Cottage. The kids loved the garden and we loved the privacy. The meals were incredible — better than most restaurants we've visited.",
    avatar: 'SR',
    stayType: 'Courtyard Cottage · 4 nights',
  },
  {
    name: 'Deepak Patel',
    location: 'Ahmedabad',
    rating: 5,
    text: "Peaceful, beautiful, and faultlessly run. The owners treat you as guests in their home, not just customers. I left feeling rested in a way I hadn't in years.",
    avatar: 'DP',
    stayType: 'Garden View Room · 2 nights',
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [animDir, setAnimDir] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) entry.target.classList.add('visible'); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  const go = (dir) => {
    setAnimDir(dir);
    setTimeout(() => {
      setCurrent((prev) =>
        dir === 'next'
          ? (prev + 1) % testimonials.length
          : (prev - 1 + testimonials.length) % testimonials.length
      );
      setAnimDir(null);
    }, 200);
  };

  const t = testimonials[current];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={sectionRef} className="reveal text-center mb-14">
          <span className="text-[#C9943A] text-xs uppercase tracking-[0.3em] font-semibold">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1B4D5C] mt-3">
            Guests Say It Best
          </h2>
        </div>

        {/* Testimonial card */}
        <div className="relative bg-[#FAF7F2] rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
          <Quote
            size={48}
            className="text-[#F5E6C8] absolute top-8 right-8 md:top-10 md:right-12"
            fill="#F5E6C8"
          />

          <div
            className="transition-opacity duration-200"
            style={{ opacity: animDir ? 0 : 1 }}
          >
            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} size={18} className="text-[#C9943A] fill-[#C9943A]" />
              ))}
            </div>

            {/* Text */}
            <p className="font-display text-xl md:text-2xl text-[#2C2C2C] leading-relaxed italic mb-8 max-w-3xl">
              "{t.text}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1B4D5C] flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
                {t.avatar}
              </div>
              <div>
                <p className="font-semibold text-[#1B4D5C]">{t.name}</p>
                <p className="text-gray-400 text-sm">{t.location} · {t.stayType}</p>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current ? 'bg-[#C9943A] w-6' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => go('prev')}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#C9943A] hover:text-[#C9943A] transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go('next')}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-[#C9943A] hover:text-[#C9943A] transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mt-10 text-center">
          {[
            { val: '320+', label: 'Happy Guests' },
            { val: '4.9★', label: 'Average Rating' },
            { val: '5 yrs', label: 'Of Excellence' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-3xl md:text-4xl font-bold text-[#1B4D5C]">
                {stat.val}
              </p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
