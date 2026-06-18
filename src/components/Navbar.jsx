import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = ['Home', 'Rooms', 'Amenities', 'Gallery', 'Contact'];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex flex-col leading-none">
          <span
            className={`font-display text-2xl font-bold tracking-tight transition-colors duration-300 ${
              scrolled ? 'text-[#1B4D5C]' : 'text-white'
            }`}
          >
            Swagat
          </span>
          <span
            className={`text-xs tracking-[0.25em] uppercase font-light transition-colors duration-300 ${
              scrolled ? 'text-[#C9943A]' : 'text-[#E0B060]'
            }`}
          >
            Stay
          </span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-[#C9943A] ${
                  scrolled ? 'text-[#2C2C2C]' : 'text-white/90'
                }`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Book Now Button */}
        <a
          href="#booking"
          className="hidden md:inline-flex items-center gap-2 bg-[#C9943A] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#B8832A] transition-all duration-300 hover:shadow-lg hover:shadow-[#C9943A]/30"
        >
          Book Now
        </a>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden hamburger flex flex-col gap-1.5 p-2 ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`block w-6 h-0.5 transition-all duration-300 ${
                scrolled ? 'bg-[#2C2C2C]' : 'bg-white'
              }`}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        } bg-white/98 backdrop-blur-md`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="block text-[#2C2C2C] font-medium py-2 border-b border-gray-100 hover:text-[#C9943A] transition-colors"
              >
                {link}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="inline-block bg-[#C9943A] text-white text-sm font-semibold px-5 py-2.5 rounded-full mt-2 hover:bg-[#B8832A] transition-colors"
            >
              Book Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
