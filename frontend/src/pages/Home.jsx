import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Flame,
  Star,
  ChevronRight,
  MapPin,
  Clock,
  UtensilsCrossed,
  Car,
  Package,
  Phone,
  ArrowRight,
  ShoppingBag,
} from 'lucide-react';
import { AnimatePresence } from 'framer-motion';

import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';
import HeroRestaurantIntro from '../components/HeroRestaurantIntro';
import PromoBannerWorldCup2026 from '../components/PromoBannerWorldCup2026';
import MenuHighlightsGrid from '../components/MenuHighlightsGrid';
import SpecialOffersSection from '../components/SpecialOffersSection';
import AboutAndFeatures from '../components/AboutAndFeatures';
import LocationMapInfo from '../components/LocationMapInfo';
import ReviewsCarousel from '../components/ReviewsCarousel';
import Footer from '../components/Footer';

import { apiGet } from '../config/api';

import heroImg from '../assets/cairo_night_street_food.jpg';
import imgCrispy from '../assets/fried_chicken_crispy_golden.jpg';
import imgSandwich from '../assets/fried_chicken_sandwich_burger.jpg';
import imgBucket from '../assets/chicken_bucket_family_meal.jpg';
import imgInterior from '../assets/fried_chicken_restaurant_interior_egypt.jpg';

const primary = '#c1272d';
const accent = '#f9ae36';
const houseGreen = '#1E3932';
const warmCream = '#f2f0eb';
const textBlack = 'rgba(0,0,0,0.87)';
const textBlackSoft = 'rgba(0,0,0,0.58)';
const textWhite = 'rgba(255,255,255,1)';
const textWhiteSoft = 'rgba(255,255,255,0.70)';

/* ─── Scroll-reveal wrapper ─── */
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Horizontal-scroll card ─── */
function HScrollCard({ item, index, onAddToCart }) {
  const [added, setAdded] = useState(false);

  function handleAdd() {
    if (onAddToCart) {
      // normalize price to number for the highlights section
      const numericPrice = typeof item.price === 'string'
        ? parseInt(item.price.replace(/[^0-9]/g, ''), 10)
        : item.price;
      onAddToCart({ ...item, price: numericPrice });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.015 }}
      className="group relative flex-shrink-0 w-[300px] sm:w-[340px] bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] overflow-hidden transition-shadow duration-300 snap-start"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#f9ae36] text-[#1a1a1a] font-['IBM_Plex_Sans']">
          <Flame className="w-3.5 h-3.5" />
          {item.badge}
        </span>
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-sm font-bold bg-white/95 text-[#c1272d] font-['Sora']">
          {item.price}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-base font-bold text-[#1a1a1a] font-['Sora'] leading-snug">
          {item.name}
        </h3>
        <p className="mt-0.5 text-sm font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
          {item.nameAr}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a] font-['IBM_Plex_Sans'] line-clamp-2">
          {item.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-[#8a8a8a] font-['IBM_Plex_Sans']">
            {item.calories}
          </span>
          <button
            onClick={handleAdd}
            className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold font-['IBM_Plex_Sans'] transition-all duration-300 active:scale-95 ${
              added ? 'bg-[#25D366] text-white' : 'bg-[#c1272d] text-white hover:brightness-105'
            }`}
          >
            {added ? '✓ أُضيف' : 'أضف للطلب'}
            {!added && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Stat item ─── */
function StatItem({ value, label, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className="text-center"
    >
      <div
        className="font-['Sora'] text-4xl sm:text-5xl font-extrabold tracking-tight"
        style={{ color: accent }}
      >
        {value}
      </div>
      <div
        className="mt-1 font-['IBM_Plex_Sans'] text-sm font-medium"
        style={{ color: textWhiteSoft }}
      >
        {label}
      </div>
    </motion.div>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  const [menuItems, setMenuItems] = useState([]);
  const [offers, setOffers] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const handleAddToCart = useCallback((item) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id, qty) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((c) => c.id !== id));
    } else {
      setCart((prev) => prev.map((c) => c.id === id ? { ...c, qty } : c));
    }
  }, []);

  const handleRemove = useCallback((id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function fetchAll() {
      try {
        const [menuRes, offersRes, reviewsRes] = await Promise.allSettled([
          apiGet('/api/menu-highlights').catch(() => null),
          apiGet('/api/special-offers').catch(() => null),
          apiGet('/api/reviews').catch(() => null),
        ]);
        if (cancelled) return;
        if (menuRes.status === 'fulfilled' && menuRes.value) {
          setMenuItems(menuRes.value);
        }
        if (offersRes.status === 'fulfilled' && offersRes.value) {
          setOffers(offersRes.value);
        }
        if (reviewsRes.status === 'fulfilled' && reviewsRes.value) {
          setReviews(reviewsRes.value);
        }
      } catch {
        // ignore
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchAll();
    return () => {
      cancelled = true;
    };
  }, []);

  const staticMenu = [
    {
      id: 1,
      name: 'Crispy Golden Chicken',
      nameAr: 'دجاج مقلي مقرمش',
      description:
        'Hand-breaded, twice-fried to a shattering crunch. Served with our secret spice blend and warm flatbread.',
      price: '245 EGP',
      image: imgCrispy,
      badge: 'Best Seller',
      calories: '620 kcal',
    },
    {
      id: 2,
      name: 'Spicy Chicken Sandwich',
      nameAr: 'ساندويتش دجاج حار',
      description:
        'Juicy thigh fillet, hot-honey glaze, pickles, and garlic mayo on a toasted brioche bun.',
      price: '185 EGP',
      image: imgSandwich,
      badge: "Chef's Pick",
      calories: '540 kcal',
    },
    {
      id: 3,
      name: 'Family Feast Bucket',
      nameAr: 'بوكيت العائلة',
      description:
        '12 pieces of mixed chicken, 4 sides, and 4 soft drinks. Perfect for sharing until 4 AM.',
      price: '395 EGP',
      image: imgBucket,
      badge: 'Value Deal',
      calories: '3,200 kcal',
    },
  ];

  const displayMenu = menuItems.length > 0 ? menuItems : staticMenu;

  const staticOffers = [
    {
      id: 1,
      name: 'World Cup Bundle',
      nameAr: 'باقة كأس العالم',
      description: '8 pcs + 2 sides + 4 drinks during every match.',
      price: '299 EGP',
      originalPrice: '380 EGP',
      image: imgBucket,
      badge: 'Limited',
      calories: '2,400 kcal',
    },
    {
      id: 2,
      name: 'Midnight Crunch Box',
      nameAr: 'صندوق منتصف الليل',
      description: '4 pcs + fries + coleslaw after 11 PM.',
      price: '149 EGP',
      originalPrice: '195 EGP',
      image: imgCrispy,
      badge: 'Late Night',
      calories: '890 kcal',
    },
    {
      id: 3,
      name: 'Sandwich Duo',
      nameAr: 'ساندويتش مزدوج',
      description: '2 spicy chicken sandwiches + 2 drinks.',
      price: '329 EGP',
      originalPrice: '420 EGP',
      image: imgSandwich,
      badge: 'Popular',
      calories: '1,200 kcal',
    },
  ];

  const displayOffers = offers.length > 0 ? offers : staticOffers;

  return (
    <div className="min-h-screen bg-[#f2f0eb]">
      <Header />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src={heroImg}
            alt="Cairo night street food atmosphere"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />
        </motion.div>

        <motion.div
          className="relative z-10 min-h-screen flex flex-col justify-end pb-20 px-6 md:px-16"
          style={{ opacity: heroOpacity }}
        >
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm">
              <span className="inline-block h-2 w-2 rounded-full bg-[#f9ae36]" />
              <span className="font-['IBM_Plex_Sans'] text-xs font-medium tracking-wide text-white/90">
                مطعم البركة دجاج مقلي
              </span>
            </div>

            <h1
              className="font-['Sora'] text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-tight"
              style={{ letterSpacing: '-0.03em' }}
            >
              El Baraka Fried Chicken
            </h1>
            <p
              className="mt-3 font-['Sora'] text-2xl md:text-3xl font-semibold text-[#f9ae36]"
              style={{ letterSpacing: '-0.01em' }}
            >
              دجاج مقلي مصري أصيل
            </p>
            <p className="mt-5 max-w-xl font-['IBM_Plex_Sans'] text-base md:text-lg leading-relaxed text-white/80">
              Crispy golden fried chicken crafted with Egyptian soul. Served hot
              from our kitchen in El Maqattam to your table, car, or doorstep.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/90 backdrop-blur-sm">
                <Star className="h-4 w-4 text-[#f9ae36]" />
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
                  4.7
                </span>
                <span className="font-['IBM_Plex_Sans'] text-sm text-white/60">
                  (1,676 reviews)
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/90 backdrop-blur-sm">
                <Clock className="h-4 w-4 text-[#f9ae36]" />
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
                  Closes at 4 AM
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-white/90 backdrop-blur-sm">
                <MapPin className="h-4 w-4 text-[#f9ae36]" />
                <span className="font-['IBM_Plex_Sans'] text-sm font-medium">
                  El Maqattam, Cairo
                </span>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#order"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#1a1a1a] shadow-lg transition-all duration-300 hover:brightness-105 active:scale-95"
              >
                Order Now
                <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-transparent px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 active:scale-95"
              >
                View Menu
              </a>
            </div>

            <p className="mt-5 font-['IBM_Plex_Sans'] text-sm text-white/60">
              200–400 EGP per person · Dine-in · Drive-through · Contactless
              delivery
            </p>
          </div>
        </motion.div>

        {/* Glass pill tagline chip */}
        <div className="absolute bottom-8 right-6 md:right-16 z-20">
          <div className="rounded-2xl border border-white/30 bg-white/10 backdrop-blur-md px-6 py-3">
            <span className="font-['IBM_Plex_Sans'] text-sm font-medium text-white">
              🔥 Open until 4 AM daily
            </span>
          </div>
        </div>
      </section>

      {/* ─── PROMO BANNER ─── */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <PromoBannerWorldCup2026 />
      </div>

      {/* ─── HORIZONTAL SCROLL: MENU HIGHLIGHTS ─── */}
      <section id="menu" className="relative py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-[0.08em] uppercase bg-[#f9ae36]/20 text-[#c1272d] font-['IBM_Plex_Sans']">
              Signature Selection
            </span>
            <div className="mt-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] font-['Sora'] tracking-tight">
                  Menu Highlights
                </h2>
                <p className="mt-1 text-lg font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
                  أبرز أطباقنا
                </p>
              </div>
              <p className="text-sm text-[#5a5a5a] font-['IBM_Plex_Sans'] max-w-sm">
                Hand-breaded, twice-fried, and spiced the Egyptian way. Pick
                your crunch.
              </p>
            </div>
          </Reveal>
        </div>

        <div
          className="mt-10 flex gap-5 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-4 scroll-smooth snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#c1272d transparent',
          }}
        >
          {displayMenu.map((item, i) => (
            <HScrollCard key={item.id} item={item} index={i} onAddToCart={handleAddToCart} />
          ))}
          <div className="flex-shrink-0 w-4 sm:w-8" />
        </div>

        <div className="mt-4 text-center">
          <span className="text-xs font-medium text-[#9a9a9a] font-['IBM_Plex_Sans']">
            Swipe or scroll to explore
          </span>
        </div>
      </section>

      {/* ─── DETAIL: 50/50 SPLIT FEATURE ─── */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <Reveal>
              <div className="relative rounded-[16px] overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
                <img
                  src={imgInterior}
                  alt="El Baraka restaurant interior"
                  className="w-full h-80 sm:h-96 object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2">
                    <Star className="h-4 w-4 text-[#f9ae36] fill-current" />
                    <span className="font-['Sora'] text-sm font-bold text-[#1a1a1a]">
                      4.7
                    </span>
                    <span className="font-['IBM_Plex_Sans'] text-xs text-[#5a5a5a]">
                      1,676 reviews
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-[0.08em] uppercase bg-[#f9ae36]/20 text-[#c1272d] font-['IBM_Plex_Sans']">
                  Our Story
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] font-['Sora'] tracking-tight leading-tight">
                  Fried Chicken, Egyptian Soul
                </h2>
                <p className="mt-1 text-lg font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
                  دجاج مقلي بروح مصرية
                </p>
                <p className="mt-5 text-base leading-relaxed text-[#4a4a4a] font-['IBM_Plex_Sans']">
                  El Baraka started as a small family kitchen in El Maqattam,
                  Cairo. Today we serve thousands of crispy, golden pieces every
                  night — each one hand-breaded with our secret spice blend
                  passed down through generations.
                </p>
                <p className="mt-3 text-base leading-relaxed text-[#4a4a4a] font-['IBM_Plex_Sans']">
                  We believe great fried chicken should be accessible to
                  everyone: dine in with friends, grab it from your car window,
                  or have it delivered hot to your door until 4 AM.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <div className="flex items-center gap-3 rounded-xl bg-[#f2f0eb] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c1272d]/10">
                      <UtensilsCrossed className="h-5 w-5 text-[#c1272d]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1a1a] font-['Sora']">
                        Dine-in
                      </p>
                      <p className="text-xs text-[#5a5a5a] font-['IBM_Plex_Sans']">
                        طعام داخل المطعم
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-[#f2f0eb] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c1272d]/10">
                      <Car className="h-5 w-5 text-[#c1272d]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1a1a] font-['Sora']">
                        Drive-through
                      </p>
                      <p className="text-xs text-[#5a5a5a] font-['IBM_Plex_Sans']">
                        طلب من السيارة
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-[#f2f0eb] px-4 py-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#c1272d]/10">
                      <Package className="h-5 w-5 text-[#c1272d]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1a1a1a] font-['Sora']">
                        Contactless Delivery
                      </p>
                      <p className="text-xs text-[#5a5a5a] font-['IBM_Plex_Sans']">
                        توصيل بدون تلامس
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── STATS BAND ─── */}
      <section
        className="relative py-16 sm:py-20"
        style={{ backgroundColor: houseGreen }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatItem value="4.7" label="Average Rating" delay={0} />
            <StatItem value="1,676" label="Happy Reviews" delay={0.1} />
            <StatItem value="4 AM" label="Open Late" delay={0.2} />
            <StatItem value="3" label="Ways to Order" delay={0.3} />
          </div>
        </div>
      </section>

      {/* ─── SPECIAL OFFERS ─── */}
      <section id="offers" className="relative py-20 bg-[#f2f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-[0.08em] uppercase bg-[#f9ae36]/20 text-[#c1272d] font-['IBM_Plex_Sans']">
                  Limited Time
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] font-['Sora'] tracking-tight">
                  Special Offers
                </h2>
                <p className="mt-1 text-lg font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
                  عروض خاصة
                </p>
              </div>
              <p className="text-sm text-[#5a5a5a] font-['IBM_Plex_Sans'] max-w-sm">
                Grab these bundles before they are gone. Fresh deals every match
                night.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayOffers.map((offer, i) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: i * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="group relative bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.15)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] overflow-hidden transition-shadow duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#f9ae36] text-[#1a1a1a] font-['IBM_Plex_Sans']">
                    <Flame className="w-3.5 h-3.5" />
                    {offer.badge}
                  </span>
                  {offer.originalPrice && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 text-[#5a5a5a] line-through font-['IBM_Plex_Sans']">
                      {offer.originalPrice}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#1a1a1a] font-['Sora'] leading-snug">
                    {offer.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
                    {offer.nameAr}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a4a4a] font-['IBM_Plex_Sans']">
                    {offer.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-[#c1272d] font-['Sora']">
                      {offer.price}
                    </span>
                    <button className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold bg-[#c1272d] text-white font-['IBM_Plex_Sans'] transition-all duration-300 hover:brightness-105 active:scale-95">
                      Order
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── ABOUT & FEATURES ─── */}
      <section id="about" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutAndFeatures />
        </div>
      </section>

      {/* ─── LOCATION ─── */}
      <section id="order" className="relative py-20 bg-[#f2f0eb]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LocationMapInfo />
        </div>
      </section>

      {/* ─── REVIEWS ─── */}
      <section id="reviews" className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ReviewsCarousel reviews={reviews} />
        </div>
      </section>

      {/* ─── CTA BAND ─── */}
      <section
        className="relative py-20 sm:py-28 overflow-hidden"
        style={{ backgroundColor: houseGreen }}
      >
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(255,255,255,0.15) 0px, rgba(255,255,255,0.15) 1px, transparent 1px, transparent 12px)',
            }}
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-['Sora'] text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Ready to crunch?
            </h2>
            <p className="mt-4 font-['IBM_Plex_Sans'] text-lg text-white/70 max-w-xl mx-auto">
              Order online for pickup, drive-through, or contactless delivery.
              Open until 4 AM.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#order"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-[#1a1a1a] shadow-lg transition-all duration-300 hover:brightness-105 active:scale-95"
              >
                Order Now
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <a
                href="tel:+201234567890"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-transparent px-8 py-3.5 font-['IBM_Plex_Sans'] text-sm font-semibold text-white transition-all duration-300 hover:bg-white/10 active:scale-95"
              >
                <Phone className="h-4 w-4" />
                Call Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <Footer />

      {/* ─── CART DRAWER OVERLAY ─── */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
              onClick={() => setCartOpen(false)}
            />
            <CartDrawer
              cart={cart}
              onUpdateQty={handleUpdateQty}
              onRemove={handleRemove}
              onClose={() => setCartOpen(false)}
            />
          </>
        )}
      </AnimatePresence>

      {/* ─── FLOATING CART BUTTON ─── */}
      <AnimatePresence>
        {cartCount > 0 && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="fixed bottom-24 right-6 z-50 flex items-center gap-2 rounded-full bg-[#c1272d] px-5 py-3.5 shadow-[0_4px_20px_rgba(193,39,45,0.45)] hover:shadow-[0_6px_28px_rgba(193,39,45,0.6)] transition-shadow duration-300"
          >
            <ShoppingBag className="w-5 h-5 text-white" />
            <span className="font-['IBM_Plex_Sans'] text-sm font-semibold text-white">طلبي</span>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[#c1272d] text-xs font-bold font-['Sora']">
              {cartCount}
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* ─── WHATSAPP FLOATING BUTTON ─── */}
      <motion.a
        href="https://wa.me/201234567890?text=%D8%A3%D9%87%D9%84%D8%A7%D9%8B%20%D9%85%D8%B7%D8%B9%D9%85%20%D8%A7%D9%84%D8%A8%D8%B1%D9%83%D8%A9%20%F0%9F%8D%97%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D8%A3%D9%86%20%D8%A3%D8%B7%D9%84%D8%A8"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order via WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-5 py-3.5 shadow-[0_4px_20px_rgba(37,211,102,0.45)] transition-shadow duration-300 hover:shadow-[0_6px_28px_rgba(37,211,102,0.6)]"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-5 w-5 flex-shrink-0" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
        <span className="font-['IBM_Plex_Sans'] text-sm font-semibold text-white">اطلب الآن</span>
      </motion.a>
    </div>
  );
}
