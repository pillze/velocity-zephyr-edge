import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Star, ChefHat } from 'lucide-react';

const footerLinks = [
  { label: 'Menu', route: '#menu' },
  { label: 'Offers', route: '#offers' },
  { label: 'About', route: '#about' },
  { label: 'Reviews', route: '#reviews' },
  { label: 'Order Now', route: '#order' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Top decorative gold band */}
      <div className="h-1 w-full bg-[#f9ae36]" />

      {/* Main footer surface: deep green inspired by Starbucks House Green */}
      <div className="bg-[#1E3932] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-5"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c1272d]">
                  <ChefHat className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-['Sora'] text-xl font-bold tracking-tight text-white">
                  El Baraka Fried Chicken
                </h3>
              </div>
              <p className="font-['IBM_Plex_Sans'] text-sm leading-relaxed text-white/70">
                مطعم البركة دجاج مقلي — serving golden, crispy fried chicken with authentic Egyptian flavor since day one.
              </p>
              <div className="flex items-center gap-2 text-[#f9ae36]">
                <Star className="h-4 w-4 fill-[#f9ae36]" />
                <span className="font-['Sora'] text-sm font-semibold">4.7</span>
                <span className="font-['IBM_Plex_Sans'] text-xs text-white/60">
                  (1,676 reviews)
                </span>
              </div>
            </motion.div>

            {/* Quick Links Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-5"
            >
              <h4 className="font-['Sora'] text-sm font-semibold uppercase tracking-[0.08em] text-[#f9ae36]">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.route}>
                    <a
                      href={link.route}
                      className="font-['IBM_Plex_Sans'] text-sm text-white/70 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-5"
            >
              <h4 className="font-['Sora'] text-sm font-semibold uppercase tracking-[0.08em] text-[#f9ae36]">
                Contact
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f9ae36]" />
                  <span className="font-['IBM_Plex_Sans'] text-sm text-white/70">
                    شارع 9، الأباجية, El-Khalifa, Cairo
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f9ae36]" />
                  <span className="font-['IBM_Plex_Sans'] text-sm text-white/70">
                    El Maqattam, Cairo
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#f9ae36]" />
                  <span className="font-['IBM_Plex_Sans'] text-sm text-white/70">
                    Order Now
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#f9ae36]" />
                  <span className="font-['IBM_Plex_Sans'] text-sm text-white/70">
                    Closes at 4 AM
                  </span>
                </li>
              </ul>
            </motion.div>

            {/* Services & Price Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-5"
            >
              <h4 className="font-['Sora'] text-sm font-semibold uppercase tracking-[0.08em] text-[#f9ae36]">
                Services
              </h4>
              <ul className="space-y-3">
                <li className="font-['IBM_Plex_Sans'] text-sm text-white/70 capitalize">
                  Dine-in
                </li>
                <li className="font-['IBM_Plex_Sans'] text-sm text-white/70 capitalize">
                  Drive-through
                </li>
                <li className="font-['IBM_Plex_Sans'] text-sm text-white/70 capitalize">
                  Contactless Delivery
                </li>
              </ul>
              <div className="pt-2">
                <p className="font-['IBM_Plex_Sans'] text-xs uppercase tracking-[0.08em] text-white/50">
                  Price Range
                </p>
                <p className="mt-1 font-['Sora'] text-lg font-semibold text-white">
                  200-400 EGP <span className="text-sm font-normal text-white/60">per person</span>
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row sm:px-8 lg:px-12">
            <p className="font-['IBM_Plex_Sans'] text-xs text-white/50">
              &copy; {new Date().getFullYear()} El Baraka Fried Chicken. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.slice(0, 3).map((link) => (
                <a
                  key={link.route}
                  href={link.route}
                  className="font-['IBM_Plex_Sans'] text-xs text-white/50 transition-colors duration-200 hover:text-white/80"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
