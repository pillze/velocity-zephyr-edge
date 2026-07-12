import { motion } from 'framer-motion';
import { Utensils, Car, Truck, Clock, Banknote, Star, Award } from 'lucide-react';

const services = [
  {
    key: 'dine-in',
    label: 'Dine-In',
    arabic: 'تناول الطعام في المطعم',
    icon: Utensils,
    description: 'Enjoy our crispy golden chicken in a warm, family-friendly atmosphere.',
  },
  {
    key: 'drive-through',
    label: 'Drive-Through',
    arabic: 'خدمة السيارات',
    icon: Car,
    description: 'Quick, convenient ordering without leaving your car.',
  },
  {
    key: 'contactless-delivery',
    label: 'Contactless Delivery',
    arabic: 'توصيل بدون تلامس',
    icon: Truck,
    description: 'Fresh fried chicken delivered safely to your door.',
  },
];

const stats = [
  { value: '4.7', label: 'Rating', icon: Star },
  { value: '1,676', label: 'Reviews', icon: Award },
  { value: '4 AM', label: 'Open Late', icon: Clock },
  { value: '200–400', label: 'EGP / person', icon: Banknote },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function AboutAndFeatures() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden"
      style={{ backgroundColor: '#f2f0eb' }}
    >
      {/* Warm top border accent */}
      <div className="h-1 w-full" style={{ backgroundColor: '#c1272d' }} />

      <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        {/* Section header */}
        <motion.div
          className="mb-14 md:mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          <motion.p
            variants={fadeUp}
            className="mb-3 text-sm font-semibold uppercase tracking-[0.12em]"
            style={{ color: '#c1272d', fontFamily: "'IBM Plex Sans', sans-serif" }}
          >
            About Us
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="max-w-3xl text-3xl font-bold leading-tight md:text-4xl lg:text-5xl"
            style={{ color: '#1E3932', fontFamily: "'Sora', sans-serif", letterSpacing: '-0.02em' }}
          >
            El Baraka Fried Chicken
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-xl text-lg font-medium"
            style={{ color: 'rgba(0,0,0,0.58)', fontFamily: "'IBM Plex Sans', sans-serif" }}
          >
            مطعم البركة دجاج مقلي
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-base leading-relaxed md:text-lg"
            style={{ color: 'rgba(0,0,0,0.58)', fontFamily: "'IBM Plex Sans', sans-serif" }}
          >
            We serve crispy, golden fried chicken with authentic Egyptian flavor.
            From late-night cravings to family feasts, El Baraka is here to satisfy.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
        >
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.key}
                variants={fadeUp}
                whileHover={{ y: -4, scale: 1.01 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition-shadow duration-300 hover:shadow-lg"
                style={{ borderColor: 'rgba(0,0,0,0.06)' }}
              >
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full"
                  style={{ backgroundColor: 'rgba(193,39,45,0.08)' }}
                >
                  <Icon className="h-6 w-6" style={{ color: '#c1272d' }} />
                </div>
                <h3
                  className="text-lg font-bold"
                  style={{ color: '#1E3932', fontFamily: "'Sora', sans-serif", letterSpacing: '-0.01em' }}
                >
                  {s.label}
                </h3>
                <p
                  className="mt-1 text-sm font-medium"
                  style={{ color: 'rgba(0,0,0,0.58)', fontFamily: "'IBM Plex Sans', sans-serif" }}
                >
                  {s.arabic}
                </p>
                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: 'rgba(0,0,0,0.58)', fontFamily: "'IBM Plex Sans', sans-serif" }}
                >
                  {s.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats band */}
        <motion.div
          className="mt-16 grid grid-cols-2 gap-4 md:mt-20 md:grid-cols-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="flex flex-col items-center rounded-2xl border p-6 text-center"
                style={{
                  backgroundColor: '#1E3932',
                  borderColor: 'rgba(255,255,255,0.08)',
                }}
              >
                <Icon className="mb-3 h-6 w-6" style={{ color: '#f9ae36' }} />
                <span
                  className="text-2xl font-bold md:text-3xl"
                  style={{ color: '#ffffff', fontFamily: "'Sora', sans-serif", letterSpacing: '-0.02em' }}
                >
                  {stat.value}
                </span>
                <span
                  className="mt-1 text-sm font-medium"
                  style={{ color: 'rgba(255,255,255,0.70)', fontFamily: "'IBM Plex Sans', sans-serif" }}
                >
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
