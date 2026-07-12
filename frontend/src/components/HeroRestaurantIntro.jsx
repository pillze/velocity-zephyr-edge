import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Star, ChevronRight } from 'lucide-react';
import heroImg from '../assets/cairo_night_street_food.jpg';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: 'easeOut' },
};

const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.12 },
  },
};

export default function HeroRestaurantIntro() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Full-bleed background image with warm dark overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Cairo night street food atmosphere"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1E3932]/80" />
        <div className="absolute inset-0 bg-[#006241]/30" />
      </div>

      <motion.div
        className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl flex-col justify-center px-6 py-20 md:px-10 lg:px-14"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {/* Brand badge */}
        <motion.div
          variants={fadeUp}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(255,255,255,0.20)] bg-[rgba(255,255,255,0.10)] px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#f9ae36]" />
          <span className="font-['IBM_Plex_Sans'] text-xs font-medium tracking-wide text-[rgba(255,255,255,0.90)]">
            مطعم البركة دجاج مقلي
          </span>
        </motion.div>

        {/* Dual-language headline */}
        <motion.h1
          variants={fadeUp}
          className="font-['Sora'] text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl"
          style={{ letterSpacing: '-0.02em' }}
        >
          El Baraka Fried Chicken
        </motion.h1>
        <motion.p
          variants={fadeUp}
          className="mt-3 font-['Sora'] text-2xl font-semibold text-[#f9ae36] md:text-3xl"
          style={{ letterSpacing: '-0.01em' }}
        >
          دجاج مقلي مصري أصيل
        </motion.p>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-xl font-['IBM_Plex_Sans'] text-base leading-relaxed text-[rgba(255,255,255,0.80)] md:text-lg"
        >
          Crispy golden fried chicken crafted with Egyptian soul. Served hot from
          our kitchen in El Maqattam to your table, car, or doorstep.
        </motion.p>

        {/* Quick info chips */}
        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <div className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.10)] px-4 py-2 text-[rgba(255,255,255,0.90)] backdrop-blur-sm">
            <Star className="h-4 w-4 text-[#f9ae36]" />
            <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
              4.7
            </span>
            <span className="font-['IBM_Plex_Sans'] text-sm text-[rgba(255,255,255,0.60)]">
              (1,676 reviews)
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.10)] px-4 py-2 text-[rgba(255,255,255,0.90)] backdrop-blur-sm">
            <Clock className="h-4 w-4 text-[#f9ae36]" />
            <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
              Closes at 4 AM
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[rgba(255,255,255,0.10)] px-4 py-2 text-[rgba(255,255,255,0.90)] backdrop-blur-sm">
            <MapPin className="h-4 w-4 text-[#f9ae36]" />
            <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
              El Maqattam, Cairo
            </span>
          </div>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="#order"
            className="group inline-flex items-center gap-2 rounded-full bg-[#c1272d] px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-white shadow-[0_4px_12px_rgba(0,0,0,0.25)] transition-all duration-300 hover:brightness-110 active:scale-95"
          >
            Order Now
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <Link
            to="#menu"
            className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.30)] bg-transparent px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-white transition-all duration-300 hover:bg-[rgba(255,255,255,0.08)] active:scale-95"
          >
            View Menu
          </Link>
        </motion.div>

        {/* Price hint */}
        <motion.p
          variants={fadeUp}
          className="mt-5 font-['IBM_Plex_Sans'] text-sm text-[rgba(255,255,255,0.60)]"
        >
          200–400 EGP per person · Dine-in · Drive-through · Contactless delivery
        </motion.p>
      </motion.div>

      {/* Bottom wave / fade into next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-24 bg-[#f2f0eb]" style={{ clipPath: 'ellipse(70% 100% at 50% 100%)' }} />
    </section>
  );
}
