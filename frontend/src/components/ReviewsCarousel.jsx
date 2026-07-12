import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Ahmed K.',
    rating: 5,
    text: 'Best fried chicken in Cairo, hands down. The crispy coating and juicy meat are unmatched. We order the family bucket every weekend!',
    date: '2 weeks ago',
  },
  {
    id: 2,
    name: 'Nour S.',
    rating: 5,
    text: 'The spicy chicken sandwich is incredible — perfectly balanced heat and flavor. Delivery is always fast and the food arrives hot.',
    date: '1 month ago',
  },
  {
    id: 3,
    name: 'Omar H.',
    rating: 5,
    text: 'Love the late hours! After a night out, El Baraka is our go-to spot. The 4 AM closing time is a lifesaver.',
    date: '3 weeks ago',
  },
  {
    id: 4,
    name: 'Layla M.',
    rating: 4,
    text: 'Great value for money. The family meal deals are generous and the chicken is always fresh. Highly recommend the drive-through.',
    date: '2 months ago',
  },
  {
    id: 5,
    name: 'Youssef A.',
    rating: 5,
    text: 'Authentic Egyptian fried chicken with that perfect golden crunch. The staff is friendly and the restaurant is always clean.',
    date: '1 week ago',
  },
  {
    id: 6,
    name: 'Fatima R.',
    rating: 5,
    text: 'We drove from Maadi just to try it after hearing so much hype. Worth every minute of the drive! The chicken bucket is legendary.',
    date: '3 days ago',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          className={
            i < rating
              ? 'fill-[#f9ae36] text-[#f9ae36]'
              : 'fill-transparent text-[#d4e9e2]'
          }
        />
      ))}
    </div>
  );
}

export default function ReviewsCarousel() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    const ro = new ResizeObserver(checkScroll);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      ro.disconnect();
    };
  }, []);

  const scrollBy = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = 340;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - (scrollRef.current?.offsetLeft ?? 0));
    setScrollLeft(scrollRef.current?.scrollLeft ?? 0);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - (scrollRef.current?.offsetLeft ?? 0);
    const walk = (x - startX) * 1.2;
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollLeft - walk;
    }
  };

  const handleMouseUp = () => setIsDragging(false);
  const handleMouseLeave = () => setIsDragging(false);

  return (
    <section
      id="reviews"
      className="relative w-full py-16 md:py-24"
      style={{ backgroundColor: '#f2f0eb' }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 md:mb-14"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span
                className="mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em]"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  backgroundColor: '#c1272d',
                  color: '#ffffff',
                }}
              >
                What Our Customers Say
              </span>
              <h2
                className="mt-2 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
                style={{
                  fontFamily: "'Sora', sans-serif",
                  color: '#1E3932',
                  letterSpacing: '-0.02em',
                }}
              >
                Loved by Thousands
              </h2>
              <p
                className="mt-3 max-w-xl text-base leading-relaxed md:text-lg"
                style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  color: 'rgba(0,0,0,0.58)',
                }}
              >
                Real reviews from real chicken lovers across Cairo.
              </p>
            </div>

            {/* Rating badge */}
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-4 rounded-2xl border px-5 py-4"
              style={{
                borderColor: 'rgba(0,0,0,0.06)',
                backgroundColor: '#ffffff',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              }}
            >
              <div className="text-center">
                <div
                  className="text-3xl font-bold"
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    color: '#1E3932',
                  }}
                >
                  4.7
                </div>
                <StarRating rating={5} />
              </div>
              <div
                className="h-10 w-px"
                style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
              />
              <div>
                <div
                  className="text-lg font-semibold"
                  style={{
                    fontFamily: "'Sora', sans-serif",
                    color: '#1E3932',
                  }}
                >
                  1,676
                </div>
                <div
                  className="text-sm"
                  style={{
                    fontFamily: "'IBM Plex Sans', sans-serif",
                    color: 'rgba(0,0,0,0.58)',
                  }}
                >
                  Reviews
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          {/* Scroll container */}
          <div
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseLeave}
            className="scrollbar-hide flex cursor-grab gap-5 overflow-x-auto scroll-smooth px-1 pb-4 active:cursor-grabbing"
            style={{
              scrollSnapType: 'x mandatory',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className="flex-shrink-0 select-none"
                style={{
                  scrollSnapAlign: 'start',
                  width: 'min(340px, 85vw)',
                }}
              >
                <div
                  className="flex h-full flex-col rounded-2xl border p-6 transition-shadow duration-300"
                  style={{
                    backgroundColor: '#ffffff',
                    borderColor: 'rgba(0,0,0,0.06)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 8px 24px rgba(0,0,0,0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow =
                      '0 1px 3px rgba(0,0,0,0.06)';
                  }}
                >
                  {/* Quote icon */}
                  <div className="mb-4">
                    <Quote
                      size={28}
                      style={{ color: '#c1272d', opacity: 0.25 }}
                    />
                  </div>

                  {/* Stars */}
                  <div className="mb-3">
                    <StarRating rating={review.rating} />
                  </div>

                  {/* Review text */}
                  <p
                    className="mb-5 flex-1 text-sm leading-relaxed"
                    style={{
                      fontFamily: "'IBM Plex Sans', sans-serif",
                      color: 'rgba(0,0,0,0.87)',
                    }}
                  >
                    "{review.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center justify-between border-t pt-4" style={{ borderColor: 'rgba(0,0,0,0.06)' }}>
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold"
                        style={{
                          fontFamily: "'Sora', sans-serif",
                          backgroundColor: '#c1272d',
                          color: '#ffffff',
                        }}
                      >
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div
                          className="text-sm font-semibold"
                          style={{
                            fontFamily: "'Sora', sans-serif",
                            color: '#1E3932',
                          }}
                        >
                          {review.name}
                        </div>
                        <div
                          className="text-xs"
                          style={{
                            fontFamily: "'IBM Plex Sans', sans-serif",
                            color: 'rgba(0,0,0,0.58)',
                          }}
                        >
                          Verified Customer
                        </div>
                      </div>
                    </div>
                    <span
                      className="text-xs"
                      style={{
                        fontFamily: "'IBM Plex Sans', sans-serif",
                        color: 'rgba(0,0,0,0.38)',
                      }}
                    >
                      {review.date}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Previous review"
            className="absolute -left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition-all duration-200 md:flex"
            style={{
              backgroundColor: canScrollLeft ? '#ffffff' : '#f9f9f9',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              opacity: canScrollLeft ? 1 : 0.4,
              cursor: canScrollLeft ? 'pointer' : 'default',
            }}
            disabled={!canScrollLeft}
          >
            <ChevronLeft size={20} style={{ color: '#1E3932' }} />
          </button>

          <button
            onClick={() => scrollBy(1)}
            aria-label="Next review"
            className="absolute -right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full shadow-md transition-all duration-200 md:flex"
            style={{
              backgroundColor: canScrollRight ? '#ffffff' : '#f9f9f9',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              opacity: canScrollRight ? 1 : 0.4,
              cursor: canScrollRight ? 'pointer' : 'default',
            }}
            disabled={!canScrollRight}
          >
            <ChevronRight size={20} style={{ color: '#1E3932' }} />
          </button>
        </div>

        {/* Scroll hint dots */}
        <div className="mt-6 flex justify-center gap-2 md:hidden">
          {reviews.map((_, i) => (
            <div
              key={i}
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: i === 0 ? '#c1272d' : 'rgba(0,0,0,0.15)',
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
