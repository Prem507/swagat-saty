import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const images = [
  {
    src: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    alt: 'Hotel pool with tropical surroundings',
    span: 'col-span-2 row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=600&q=80',
    alt: 'Cozy bedroom interior',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&q=80',
    alt: 'Luxury bathroom',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80',
    alt: 'Restaurant dining area',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
    alt: 'Garden view terrace',
    span: '',
  },
  {
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80',
    alt: 'Property exterior at dusk',
    span: 'col-span-2',
  },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState(null);
  const sectionRef = useRef(null);
  const itemRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const items = itemRefs.current;
    items.forEach((el) => el && observer.observe(el));
    return () => items.forEach((el) => el && observer.unobserve(el));
  }, []);

  useEffect(() => {
    const close = (e) => { if (e.key === 'Escape') setLightbox(null); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, []);

  return (
    <section id="gallery" className="py-24 bg-[#FAF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={(el) => (itemRefs.current[0] = el)}
          className="reveal text-center mb-14"
        >
          <span className="text-[#C9943A] text-xs uppercase tracking-[0.3em] font-semibold">
            Gallery
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#1B4D5C] mt-3 mb-4">
            See It for Yourself
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto leading-relaxed">
            Spaces designed with intent — every corner of Swagat Stay has a story to tell.
          </p>
        </div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
          {images.map((img, i) => (
            <div
              key={i}
              ref={(el) => (itemRefs.current[i + 1] = el)}
              className={`reveal reveal-delay-${Math.min(i + 1, 4)} ${img.span} overflow-hidden rounded-2xl cursor-pointer group relative`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#1B4D5C]/0 group-hover:bg-[#1B4D5C]/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 rounded-full p-2 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={22} />
          </button>
          <img
            src={lightbox.src}
            alt={lightbox.alt}
            className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
