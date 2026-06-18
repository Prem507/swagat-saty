import React, { useEffect, useRef } from 'react';
import { Wifi, UtensilsCrossed, Car, Leaf, ShieldCheck, HeartHandshake } from 'lucide-react';

const features = [
  {
    icon: HeartHandshake,
    title: 'Warm Hospitality',
    desc: 'Our team treats every guest like family — from personalized greetings to late-night chai.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Home-Cooked Meals',
    desc: 'Savor authentic Indian breakfasts prepared fresh each morning with local ingredients.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Wi-Fi',
    desc: 'Stay connected with seamless 100Mbps fiber internet throughout the property.',
  },
  {
    icon: Leaf,
    title: 'Eco-Friendly Stay',
    desc: 'Solar power, rainwater harvesting, and a lush garden that breathes with the seasons.',
  },
  {
    icon: Car,
    title: 'Airport Transfers',
    desc: 'Hassle-free pickup and drop-off available 24/7 — just let us know your flight details.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Secure',
    desc: '24-hour security, CCTV monitoring, and a safe in every room for your peace of mind.',
  },
];

const Features = () => {
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const items = itemRefs.current;
    items.forEach((el) => el && observer.observe(el));
    return () => items.forEach((el) => el && observer.unobserve(el));
  }, []);

  return (
    <section id="amenities" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={(el) => (itemRefs.current[0] = el)}
          className="reveal text-center mb-16"
        >
          <span className="text-[#C9943A] text-xs uppercase tracking-[0.3em] font-semibold">
            Why Swagat Stay
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1B4D5C] mt-3 mb-4">
            A Stay That Cares
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto leading-relaxed">
            Every detail at Swagat Stay is crafted to make you feel genuinely welcomed —
            not just accommodated.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={f.title}
              ref={(el) => (itemRefs.current[i + 1] = el)}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} group bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-400 border border-gray-100/80`}
            >
              <div className="w-12 h-12 bg-[#F5E6C8] rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#C9943A] transition-colors duration-300">
                <f.icon size={22} className="text-[#C9943A] group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#1B4D5C] mb-2">
                {f.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
