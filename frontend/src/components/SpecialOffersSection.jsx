import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Clock, Tag, ChevronLeft, ChevronRight, Flame } from "lucide-react";

import bucketImg from "../assets/chicken_bucket_family_meal.jpg";
import sandwichImg from "../assets/fried_chicken_sandwich_burger.jpg";
import crispyImg from "../assets/fried_chicken_crispy_golden.jpg";

const offers = [
  {
    id: 1,
    title: "Family Feast Bucket",
    subtitle: "12 pcs crispy chicken + 4 sides + 4 drinks",
    badge: "BEST VALUE",
    price: "349 EGP",
    oldPrice: "480 EGP",
    tag: "Limited Time",
    image: bucketImg,
    accent: "#c1272d",
  },
  {
    id: 2,
    title: "Spicy Crunch Combo",
    subtitle: "2 sandwiches + fries + drink",
    badge: "HOT",
    price: "199 EGP",
    oldPrice: "260 EGP",
    tag: "Today Only",
    image: sandwichImg,
    accent: "#f9ae36",
  },
  {
    id: 3,
    title: "Golden Crispy Platter",
    subtitle: "8 pcs + 2 large sides + coleslaw",
    badge: "POPULAR",
    price: "279 EGP",
    oldPrice: "380 EGP",
    tag: "Weekend Special",
    image: crispyImg,
    accent: "#c1272d",
  },
];

function OfferCard({ offer, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="group relative flex-shrink-0 w-[300px] sm:w-[340px] bg-white rounded-[16px] overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Badge */}
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-sm"
          style={{ backgroundColor: offer.accent }}
        >
          {offer.badge}
        </div>

        {/* Tag */}
        <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#1E3932]">
          <Clock size={12} />
          {offer.tag}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-['Sora'] font-bold text-lg text-[#1E3932] mb-1">
          {offer.title}
        </h3>
        <p className="font-['IBM_Plex_Sans'] text-sm text-[rgba(0,0,0,0.58)] mb-4 leading-relaxed">
          {offer.subtitle}
        </p>

        {/* Price row */}
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-['Sora'] font-bold text-2xl text-[#c1272d]">
              {offer.price}
            </span>
            <span className="font-['IBM_Plex_Sans'] text-sm text-[rgba(0,0,0,0.38)] line-through">
              {offer.oldPrice}
            </span>
          </div>
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f9ae36]/15 text-[#c1272d] text-xs font-semibold">
            <Tag size={12} />
            SAVE {parseInt(offer.oldPrice) - parseInt(offer.price)} EGP
          </div>
        </div>
      </div>

      {/* Bottom accent bar */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: offer.accent }}
      />
    </motion.div>
  );
}

export default function SpecialOffersSection() {
  const scrollRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = 360;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="offers" className="py-16 sm:py-20 bg-[#f2f0eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-2">
              <Flame size={20} className="text-[#f9ae36]" />
              <span className="font-['IBM_Plex_Sans'] text-sm font-semibold uppercase tracking-[0.08em] text-[#c1272d]">
                Limited Time
              </span>
            </div>
            <h2 className="font-['Sora'] font-bold text-3xl sm:text-4xl text-[#1E3932]">
              Special Offers
            </h2>
            <p className="font-['IBM_Plex_Sans'] text-[rgba(0,0,0,0.58)] mt-2 max-w-md">
              Grab these exclusive deals before they’re gone — fresh, crispy, and made for sharing.
            </p>
          </motion.div>

          {/* Arrow controls (desktop) */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center text-[#1E3932] hover:bg-[#1E3932] hover:text-white transition-colors duration-200"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.15)] flex items-center justify-center text-[#1E3932] hover:bg-[#1E3932] hover:text-white transition-colors duration-200"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Horizontal scroll row */}
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {offers.map((offer, i) => (
            <div key={offer.id} className="snap-start">
              <OfferCard offer={offer} index={i} />
            </div>
          ))}
        </div>

        {/* Mobile swipe hint */}
        <p className="sm:hidden text-center text-xs text-[rgba(0,0,0,0.38)] mt-3 font-['IBM_Plex_Sans']">
          Swipe to see more offers →
        </p>
      </div>
    </section>
  );
}
