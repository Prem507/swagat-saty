import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0E3040] text-white/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <p className="font-display text-2xl font-bold text-white tracking-tight">Swagat</p>
              <p className="text-[#C9943A] text-xs tracking-[0.25em] uppercase font-light">Stay</p>
            </div>
            <p className="text-sm leading-relaxed text-white/50 mb-6 max-w-xs">
              A boutique homestay where Indian warmth meets thoughtful design. Your home away from home.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#C9943A] transition-colors duration-300"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'Our Rooms', 'Amenities', 'Gallery', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '')}`}
                    className="text-sm hover:text-[#C9943A] transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Rooms */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">
              Our Rooms
            </h4>
            <ul className="space-y-3">
              {['Garden View Room', 'Heritage Suite', 'Courtyard Cottage', 'Family Package', 'Corporate Stay'].map((r) => (
                <li key={r}>
                  <a href="#rooms" className="text-sm hover:text-[#C9943A] transition-colors duration-200">
                    {r}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={15} className="text-[#C9943A] mt-0.5 flex-shrink-0" />
                <span>12, Tranquil Lane, Panjim,<br />Goa – 403001, India</span>
              </li>
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-3 text-sm hover:text-[#C9943A] transition-colors">
                  <Phone size={15} className="text-[#C9943A]" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:hello@swagatstay.in" className="flex items-center gap-3 text-sm hover:text-[#C9943A] transition-colors">
                  <Mail size={15} className="text-[#C9943A]" />
                  hello@swagatstay.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Swagat Stay. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
