import React, { useEffect, useRef } from 'react';
import { Users, Maximize2, Wifi, Wind } from 'lucide-react';

const rooms = [
  {
    name: 'Garden View Room',
    type: 'Standard',
    price: '₹2,499',
    per: 'per night',
    img: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80',
    guests: 2,
    size: '220 sq ft',
    features: ['Garden View', 'King Bed', 'AC', 'Free WiFi'],
    tag: null,
  },
  {
    name: 'Heritage Suite',
    type: 'Suite',
    price: '₹4,299',
    per: 'per night',
    img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80',
    guests: 3,
    size: '380 sq ft',
    features: ['Pool Access', 'Sitting Area', 'AC', 'Breakfast'],
    tag: 'Most Popular',
  },
  {
    name: 'Courtyard Cottage',
    type: 'Cottage',
    price: '₹5,999',
    per: 'per night',
    img: 'https://images.unsplash.com/photo-1601565415267-724db0c81c5c?w=700&q=80',
    guests: 4,
    size: '540 sq ft',
    features: ['Private Courtyard', 'Kitchenette', 'AC', 'All Meals'],
    tag: 'Best Value',
  },
];

const Rooms = () => {
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );
    const items = itemRefs.current;
    items.forEach((el) => el && observer.observe(el));
    return () => items.forEach((el) => el && observer.unobserve(el));
  }, []);

  return (
    <section id="rooms" className="py-24 bg-[#1B4D5C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={(el) => (itemRefs.current[0] = el)}
          className="reveal text-center mb-16"
        >
          <span className="text-[#E0B060] text-xs uppercase tracking-[0.3em] font-semibold">
            Our Rooms
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mt-3 mb-4">
            Rest in Comfort
          </h2>
          <p className="text-white/60 max-w-xl mx-auto leading-relaxed">
            Each room is designed with a balance of traditional Indian aesthetic and modern
            comfort — spaces that invite you to slow down.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {rooms.map((room, i) => (
            <div
              key={room.name}
              ref={(el) => (itemRefs.current[i + 1] = el)}
              className={`reveal reveal-delay-${i + 1} group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-400`}
            >
              {/* Tag */}
              {room.tag && (
                <div className="absolute top-4 left-4 z-10 bg-[#C9943A] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {room.tag}
                </div>
              )}

              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={room.img}
                  alt={room.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-[#C9943A] text-xs uppercase tracking-widest font-semibold">
                  {room.type}
                </span>
                <h3 className="font-display text-xl font-bold text-[#1B4D5C] mt-1 mb-3">
                  {room.name}
                </h3>

                {/* Quick info */}
                <div className="flex items-center gap-4 text-gray-400 text-xs mb-4">
                  <span className="flex items-center gap-1">
                    <Users size={13} /> {room.guests} guests
                  </span>
                  <span className="flex items-center gap-1">
                    <Maximize2 size={13} /> {room.size}
                  </span>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {room.features.map((f) => (
                    <span
                      key={f}
                      className="text-xs bg-[#F5E6C8] text-[#1B4D5C] px-2.5 py-1 rounded-full font-medium"
                    >
                      {f}
                    </span>
                  ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div>
                    <span className="font-display text-2xl font-bold text-[#1B4D5C]">
                      {room.price}
                    </span>
                    <span className="text-gray-400 text-xs ml-1">{room.per}</span>
                  </div>
                  <a
                    href="#booking"
                    className="bg-[#1B4D5C] text-white text-xs font-semibold px-4 py-2.5 rounded-full hover:bg-[#C9943A] transition-colors duration-300"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
