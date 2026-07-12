import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Menu', route: '#menu' },
  { label: 'Offers', route: '#offers' },
  { label: 'About', route: '#about' },
  { label: 'Reviews', route: '#reviews' },
  { label: 'Order Now', route: '#order' },
];

const primary = '#c1272d';
const accent = '#f9ae36';
const houseGreen = '#1E3932';
const textBlack = 'rgba(0,0,0,0.87)';
const textBlackSoft = 'rgba(0,0,0,0.58)';
const textWhite = 'rgba(255,255,255,1)';
const warmCream = '#f2f0eb';

function smoothScrollTo(hash) {
  if (!hash || !hash.startsWith('#')) return;
  const id = hash.slice(1);
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const isHome = location.pathname === '/';

  const handleNavClick = (e, route) => {
    if (route.startsWith('#')) {
      if (isHome) {
        e.preventDefault();
        smoothScrollTo(route);
      } else {
        // On other pages, navigate home then scroll after mount handled by page
        // For now just navigate to home; page can scroll on mount if needed
      }
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: scrolled ? warmCream : 'rgba(242,240,235,0.92)',
        backdropFilter: scrolled ? 'blur(12px) saturate(140%)' : 'blur(8px) saturate(120%)',
        WebkitBackdropFilter: scrolled ? 'blur(12px) saturate(140%)' : 'blur(8px) saturate(120%)',
        boxShadow: scrolled
          ? '0 1px 0 rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)'
          : '0 1px 0 rgba(0,0,0,0.04)',
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 outline-none focus:outline-none"
          onClick={(e) => {
            if (isHome) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <span
            className="text-lg font-bold tracking-tight sm:text-xl"
            style={{ fontFamily: "'Sora', sans-serif", color: primary, letterSpacing: '-0.16px' }}
          >
            El Baraka
          </span>
          <span
            className="hidden text-lg font-semibold tracking-tight sm:inline"
            style={{ fontFamily: "'Sora', sans-serif", color: houseGreen, letterSpacing: '-0.16px' }}
          >
            Fried Chicken
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isHash = link.route.startsWith('#');
            const active = isHash && isHome && location.hash === link.route;
            return (
              <a
                key={link.route + link.label}
                href={isHash && isHome ? link.route : '/#' + link.route.slice(1)}
                onClick={(e) => handleNavClick(e, link.route)}
                className="relative rounded-full px-3 py-2 text-sm font-medium transition-colors duration-200"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  color: active ? primary : textBlackSoft,
                }}
                onMouseEnter={(e) => {
                  if (!active) e.currentTarget.style.color = textBlack;
                }}
                onMouseLeave={(e) => {
                  if (!active) e.currentTarget.style.color = textBlackSoft;
                }}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="header-active-pill"
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ backgroundColor: 'rgba(193,39,45,0.08)' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <a
            href="#order"
            onClick={(e) => handleNavClick(e, '#order')}
            className="inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-105 active:scale-95"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              backgroundColor: primary,
              boxShadow: '0 2px 8px rgba(193,39,45,0.25)',
            }}
          >
            Order Now
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-full p-2 md:hidden"
          style={{ color: textBlack }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden md:hidden"
            style={{ backgroundColor: warmCream }}
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 pb-5 pt-1 sm:px-6">
              {navLinks.map((link, idx) => {
                const isHash = link.route.startsWith('#');
                return (
                  <motion.a
                    key={link.route + link.label}
                    href={isHash && isHome ? link.route : '/#' + link.route.slice(1)}
                    onClick={(e) => {
                      handleNavClick(e, link.route);
                      setMobileOpen(false);
                    }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.25 }}
                    className="rounded-xl px-3 py-3 text-base font-medium transition-colors"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: textBlack,
                    }}
                  >
                    {link.label}
                  </motion.a>
                );
              })}
              <div className="mt-2">
                <a
                  href="#order"
                  onClick={(e) => {
                    handleNavClick(e, '#order');
                    setMobileOpen(false);
                  }}
                  className="inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:brightness-105 active:scale-95"
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    backgroundColor: primary,
                    boxShadow: '0 2px 8px rgba(193,39,45,0.25)',
                  }}
                >
                  Order Now
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
