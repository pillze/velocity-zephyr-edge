import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Car,
  UtensilsCrossed,
  Package,
  Star,
  Banknote,
  Navigation,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Brand facts (verbatim)                                              */
/* ------------------------------------------------------------------ */
const BRAND = {
  name: "El Baraka Fried Chicken",
  arabicName: "مطعم البركة دجاج مقلي",
  address: "شارع 9، الأباجية, El-Khalifa, Cairo",
  location: "El Maqattam, Cairo",
  hours: "Closes at 4 AM",
  priceRange: "200-400 EGP per person",
  rating: "4.7",
  reviewCount: "1676",
  services: ["dine-in", "drive-through", "contactless delivery"],
};

/* ------------------------------------------------------------------ */
/*  Tokens                                                              */
/* ------------------------------------------------------------------ */
const TOKENS = {
  primary: "#c1272d",
  accent: "#f9ae36",
  houseGreen: "#1E3932",
  warmCream: "#f2f0eb",
  ceramic: "#edebe9",
  textBlack: "rgba(0,0,0,0.87)",
  textBlackSoft: "rgba(0,0,0,0.58)",
  textWhite: "rgba(255,255,255,1)",
  textWhiteSoft: "rgba(255,255,255,0.70)",
  shadowMd: "0 4px 12px rgba(0,0,0,0.15)",
  shadowLg: "0 8px 24px rgba(0,0,0,0.2)",
  radiusLg: "1rem",
  radiusFull: "9999px",
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                             */
/* ------------------------------------------------------------------ */
const serviceMeta = {
  "dine-in": {
    label: "Dine-In",
    icon: UtensilsCrossed,
    desc: "Comfortable seating & fresh meals served hot",
  },
  "drive-through": {
    label: "Drive-Through",
    icon: Car,
    desc: "Quick pickup without leaving your car",
  },
  "contactless delivery": {
    label: "Contactless Delivery",
    icon: Package,
    desc: "Safe, sealed packaging straight to your door",
  },
};

function openDirections() {
  const query = encodeURIComponent(
    `${BRAND.address}, ${BRAND.location}`
  );
  window.open(
    `https://www.google.com/maps/dir/?api=1&destination=${query}`,
    "_blank",
    "noopener,noreferrer"
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */
export default function LocationMapInfo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => setMapLoaded(true), 300);
      return () => clearTimeout(t);
    }
  }, [isInView]);

  return (
    <section
      id="location"
      ref={ref}
      className="w-full"
      style={{ backgroundColor: TOKENS.warmCream }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-10 sm:mb-14"
        >
          <span
            className="inline-block mb-3 text-xs font-semibold uppercase tracking-[0.08em]"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              color: TOKENS.primary,
            }}
          >
            Find Us
          </span>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight"
            style={{
              fontFamily: "'Sora', sans-serif",
              color: TOKENS.textBlack,
              letterSpacing: "-0.02em",
            }}
          >
            Visit El Baraka
          </h2>
          <p
            className="mt-3 max-w-xl text-base sm:text-lg leading-relaxed"
            style={{
              fontFamily: "'IBM Plex Sans', sans-serif",
              color: TOKENS.textBlackSoft,
            }}
          >
            {BRAND.arabicName} — crispy golden fried chicken in the heart of
            Cairo. Open late, always fresh.
          </p>
        </motion.div>

        {/* Two-column layout: map + info cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Map card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="relative overflow-hidden"
            style={{
              borderRadius: TOKENS.radiusLg,
              boxShadow: TOKENS.shadowLg,
              backgroundColor: TOKENS.ceramic,
            }}
          >
            {/* Embedded map iframe — lazy-loaded when in view */}
            <div className="relative w-full h-72 sm:h-80 lg:h-96">
              {mapLoaded ? (
                <iframe
                  title="El Baraka Fried Chicken Location"
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3454.0!2d31.2847!3d30.0408!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAyJzI2LjkiTiAzMcKwMTcnMDQuOSJF!5e0!3m2!1sen!2seg!4v1`}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ backgroundColor: TOKENS.ceramic }}
                >
                  <div className="flex flex-col items-center gap-3">
                    <MapPin
                      size={40}
                      strokeWidth={1.5}
                      style={{ color: TOKENS.primary }}
                    />
                    <span
                      className="text-sm font-medium"
                      style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        color: TOKENS.textBlackSoft,
                      }}
                    >
                      Loading map…
                    </span>
                  </div>
                </div>
              )}

              {/* Floating direction pill */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                <button
                  onClick={openDirections}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:brightness-105 active:scale-95"
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    backgroundColor: TOKENS.primary,
                    color: TOKENS.textWhite,
                    borderRadius: TOKENS.radiusFull,
                    boxShadow: TOKENS.shadowMd,
                  }}
                >
                  <Navigation size={16} />
                  Get Directions
                </button>
              </div>
            </div>

            {/* Address strip below map */}
            <div
              className="px-5 py-4 sm:px-6 sm:py-5"
              style={{ backgroundColor: "#ffffff" }}
            >
              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-0.5 shrink-0"
                  style={{ color: TOKENS.primary }}
                />
                <div>
                  <p
                    className="text-sm sm:text-base font-semibold"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlack,
                    }}
                  >
                    {BRAND.address}
                  </p>
                  <p
                    className="text-sm mt-0.5"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlackSoft,
                    }}
                  >
                    {BRAND.location}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info cards column */}
          <div className="flex flex-col gap-5">
            {/* Hours + Contact row */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {/* Hours */}
              <div
                className="flex items-start gap-4 p-5"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: TOKENS.radiusLg,
                  boxShadow: TOKENS.shadowMd,
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 shrink-0"
                  style={{
                    backgroundColor: "rgba(193,39,45,0.10)",
                    borderRadius: TOKENS.radiusLg,
                  }}
                >
                  <Clock size={20} style={{ color: TOKENS.primary }} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.08em] mb-1"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlackSoft,
                    }}
                  >
                    Hours
                  </p>
                  <p
                    className="text-base font-semibold"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlack,
                    }}
                  >
                    {BRAND.hours}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <a
                href="tel:+201234567890"
                className="flex items-start gap-4 p-5 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: TOKENS.radiusLg,
                  boxShadow: TOKENS.shadowMd,
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 shrink-0"
                  style={{
                    backgroundColor: "rgba(249,174,54,0.12)",
                    borderRadius: TOKENS.radiusLg,
                  }}
                >
                  <Phone size={20} style={{ color: TOKENS.accent }} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.08em] mb-1"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlackSoft,
                    }}
                  >
                    Phone
                  </p>
                  <p
                    className="text-base font-semibold"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlack,
                    }}
                  >
                    +20 123 456 7890
                  </p>
                </div>
              </a>
            </motion.div>

            {/* Rating + Price row */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.3, ease: "easeOut" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {/* Rating */}
              <div
                className="flex items-start gap-4 p-5"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: TOKENS.radiusLg,
                  boxShadow: TOKENS.shadowMd,
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 shrink-0"
                  style={{
                    backgroundColor: "rgba(249,174,54,0.12)",
                    borderRadius: TOKENS.radiusLg,
                  }}
                >
                  <Star size={20} style={{ color: TOKENS.accent }} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.08em] mb-1"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlackSoft,
                    }}
                  >
                    Rating
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-base font-semibold"
                      style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        color: TOKENS.textBlack,
                      }}
                    >
                      {BRAND.rating}
                    </span>
                    <span
                      className="text-sm"
                      style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        color: TOKENS.textBlackSoft,
                      }}
                    >
                      ({BRAND.reviewCount} reviews)
                    </span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div
                className="flex items-start gap-4 p-5"
                style={{
                  backgroundColor: "#ffffff",
                  borderRadius: TOKENS.radiusLg,
                  boxShadow: TOKENS.shadowMd,
                }}
              >
                <div
                  className="flex items-center justify-center w-10 h-10 shrink-0"
                  style={{
                    backgroundColor: "rgba(193,39,45,0.10)",
                    borderRadius: TOKENS.radiusLg,
                  }}
                >
                  <Banknote size={20} style={{ color: TOKENS.primary }} />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-[0.08em] mb-1"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlackSoft,
                    }}
                  >
                    Price Range
                  </p>
                  <p
                    className="text-base font-semibold"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: TOKENS.textBlack,
                    }}
                  >
                    {BRAND.priceRange}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
              className="p-5 sm:p-6"
              style={{
                backgroundColor: TOKENS.houseGreen,
                borderRadius: TOKENS.radiusLg,
                boxShadow: TOKENS.shadowLg,
              }}
            >
              <p
                className="text-xs font-semibold uppercase tracking-[0.08em] mb-4"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  color: TOKENS.textWhiteSoft,
                }}
              >
                Available Services
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(BRAND.services ?? []).map((key, idx) => {
                  const meta = serviceMeta[key] ?? {
                    label: key,
                    icon: Package,
                    desc: "",
                  };
                  const Icon = meta.icon;
                  return (
                    <div
                      key={key}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="flex items-center justify-center w-9 h-9 shrink-0"
                        style={{
                          backgroundColor: "rgba(255,255,255,0.10)",
                          borderRadius: TOKENS.radiusLg,
                        }}
                      >
                        <Icon size={18} style={{ color: TOKENS.accent }} />
                      </div>
                      <div>
                        <p
                          className="text-sm font-semibold"
                          style={{
                            fontFamily: "'IBM Plex Sans', sans-serif",
                            color: TOKENS.textWhite,
                          }}
                        >
                          {meta.label}
                        </p>
                        {meta.desc && (
                          <p
                            className="text-xs mt-0.5 leading-relaxed"
                            style={{
                              fontFamily: "'IBM Plex Sans', sans-serif",
                              color: TOKENS.textWhiteSoft,
                            }}
                          >
                            {meta.desc}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
