import React, { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Flame, Star, ChevronRight } from "lucide-react";

import imgCrispy from "../assets/fried_chicken_crispy_golden.jpg";
import imgSandwich from "../assets/fried_chicken_sandwich_burger.jpg";
import imgBucket from "../assets/chicken_bucket_family_meal.jpg";

const CATEGORIES = [
  { id: "all", label: "الكل", labelEn: "All" },
  { id: "chicken", label: "قطع الدجاج", labelEn: "Chicken" },
  { id: "sandwiches", label: "ساندويتشات", labelEn: "Sandwiches" },
  { id: "meals", label: "وجبات", labelEn: "Meals" },
  { id: "sides", label: "إضافات", labelEn: "Sides" },
  { id: "drinks", label: "مشروبات", labelEn: "Drinks" },
];

const MENU_ITEMS = [
  {
    id: 1,
    category: "chicken",
    name: "Crispy Golden Chicken",
    nameAr: "دجاج مقلي مقرمش",
    description: "Hand-breaded, twice-fried to a shattering crunch. Served with our secret spice blend and warm flatbread.",
    price: 245,
    image: imgCrispy,
    badge: "Best Seller",
    calories: "620 kcal",
  },
  {
    id: 2,
    category: "chicken",
    name: "Spicy Hot Pieces (4 pcs)",
    nameAr: "قطع حارة (٤ قطع)",
    description: "Fiery marinated chicken pieces with our signature Baraka spice rub, fried to crispy perfection.",
    price: 195,
    image: imgCrispy,
    badge: "Spicy",
    calories: "580 kcal",
  },
  {
    id: 3,
    category: "chicken",
    name: "Original Recipe (6 pcs)",
    nameAr: "الوصفة الأصلية (٦ قطع)",
    description: "Six golden pieces seasoned with the original Baraka blend — crispy outside, juicy inside.",
    price: 285,
    image: imgCrispy,
    badge: null,
    calories: "900 kcal",
  },
  {
    id: 4,
    category: "sandwiches",
    name: "Spicy Chicken Sandwich",
    nameAr: "ساندويتش دجاج حار",
    description: "Juicy thigh fillet, hot-honey glaze, pickles, and garlic mayo on a toasted brioche bun.",
    price: 185,
    image: imgSandwich,
    badge: "Chef's Pick",
    calories: "540 kcal",
  },
  {
    id: 5,
    category: "sandwiches",
    name: "Classic Baraka Burger",
    nameAr: "برجر البركة الكلاسيك",
    description: "Double crispy fillet, coleslaw, pickles, and our house sauce in a sesame-seed bun.",
    price: 165,
    image: imgSandwich,
    badge: null,
    calories: "620 kcal",
  },
  {
    id: 6,
    category: "sandwiches",
    name: "Zinger Wrap",
    nameAr: "زنجر راب",
    description: "Spiced chicken strips, fresh lettuce, tomato, and chipotle sauce wrapped in a soft flour tortilla.",
    price: 155,
    image: imgSandwich,
    badge: null,
    calories: "480 kcal",
  },
  {
    id: 7,
    category: "meals",
    name: "Family Feast Bucket",
    nameAr: "بوكيت العائلة",
    description: "12 pieces of mixed chicken, 4 sides, and 4 soft drinks. Perfect for sharing until 4 AM.",
    price: 395,
    image: imgBucket,
    badge: "Value Deal",
    calories: "3,200 kcal",
  },
  {
    id: 8,
    category: "meals",
    name: "Duo Meal",
    nameAr: "وجبة ثنائي",
    description: "2 crispy pieces, medium fries, coleslaw, and 2 drinks — perfect for two.",
    price: 265,
    image: imgBucket,
    badge: null,
    calories: "1,400 kcal",
  },
  {
    id: 9,
    category: "meals",
    name: "Solo Meal",
    nameAr: "وجبة فردية",
    description: "2 crispy pieces, medium fries, and a soft drink. The perfect quick meal.",
    price: 175,
    image: imgBucket,
    badge: null,
    calories: "820 kcal",
  },
  {
    id: 10,
    category: "sides",
    name: "Crispy Fries (Large)",
    nameAr: "بطاطس مقلية كبير",
    description: "Golden, extra-crispy fries seasoned with Baraka's house salt blend.",
    price: 65,
    image: imgCrispy,
    badge: null,
    calories: "380 kcal",
  },
  {
    id: 11,
    category: "sides",
    name: "Creamy Coleslaw",
    nameAr: "كول سلو كريمي",
    description: "Fresh cabbage and carrot slaw in a tangy, creamy dressing.",
    price: 45,
    image: imgCrispy,
    badge: null,
    calories: "180 kcal",
  },
  {
    id: 12,
    category: "drinks",
    name: "Soft Drink (Large)",
    nameAr: "مشروب غازي كبير",
    description: "Your choice of Pepsi, 7UP, or Mirinda — ice cold.",
    price: 40,
    image: imgBucket,
    badge: null,
    calories: "180 kcal",
  },
  {
    id: 13,
    category: "drinks",
    name: "Fresh Lemon Mint",
    nameAr: "ليمون بالنعناع",
    description: "Freshly squeezed lemon with mint and crushed ice — a Cairo classic.",
    price: 55,
    image: imgBucket,
    badge: null,
    calories: "95 kcal",
  },
];

function MenuCard({ item, index, onAddToCart }) {
  const [added, setAdded] = React.useState(false);

  function handleAdd() {
    onAddToCart(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
      whileHover={{ y: -4, scale: 1.012 }}
      layout
      className="group relative bg-white rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.12)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.18)] overflow-hidden transition-shadow duration-300"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

        {/* Badge */}
        {item.badge && (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#f9ae36] text-[#1a1a1a] font-['IBM_Plex_Sans']">
            <Flame className="w-3.5 h-3.5" />
            {item.badge}
          </span>
        )}

        {/* Price pill */}
        <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full text-sm font-bold bg-white/95 text-[#c1272d] font-['Sora']">
          {item.price} EGP
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#1a1a1a] font-['Sora'] leading-snug">
              {item.name}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
              {item.nameAr}
            </p>
          </div>
          <div className="flex items-center gap-0.5 text-[#f9ae36] shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold text-[#1a1a1a] font-['Sora']">4.7</span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4a4a4a] font-['IBM_Plex_Sans']">
          {item.description}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs font-medium text-[#8a8a8a] font-['IBM_Plex_Sans']">
            {item.calories}
          </span>
          <button
            onClick={handleAdd}
            className={`inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold font-['IBM_Plex_Sans'] transition-all duration-300 active:scale-95 ${
              added
                ? "bg-[#25D366] text-white"
                : "bg-[#c1272d] text-white hover:brightness-105"
            }`}
          >
            {added ? "✓ أُضيف" : "أضف للطلب"}
            {!added && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function MenuHighlightsGrid({ onAddToCart }) {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative py-20 bg-[#f2f0eb] overflow-hidden"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-[#e0ddd6]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-[0.08em] uppercase bg-[#f9ae36]/20 text-[#c1272d] font-['IBM_Plex_Sans']">
            Full Menu
          </span>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1a1a1a] font-['Sora'] tracking-tight">
                Our Menu
              </h2>
              <p className="mt-1 text-lg font-medium text-[#c1272d] font-['IBM_Plex_Sans']">
                قائمة الطعام الكاملة
              </p>
            </div>
            <p className="text-sm text-[#5a5a5a] font-['IBM_Plex_Sans'] max-w-sm">
              Hand-breaded, twice-fried, and spiced the Egyptian way. All prices in EGP.
            </p>
          </div>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.15 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-semibold font-['IBM_Plex_Sans'] transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-[#c1272d] text-white shadow-md"
                  : "bg-white text-[#4a4a4a] hover:bg-[#f9ae36]/20 hover:text-[#c1272d]"
              }`}
            >
              <span className="sm:hidden">{cat.label}</span>
              <span className="hidden sm:inline">{cat.labelEn} — {cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Menu grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} onAddToCart={onAddToCart} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-[#9a9a9a] font-['IBM_Plex_Sans']">
            No items in this category yet.
          </div>
        )}
      </div>
    </section>
  );
}
