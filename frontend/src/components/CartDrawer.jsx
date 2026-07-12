import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2, ChevronRight } from "lucide-react";

export default function CartDrawer({ cart, onUpdateQty, onRemove, onClose }) {
  const [note, setNote] = useState("");

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.qty, 0);

  function buildWhatsAppMessage() {
    let msg = "مرحبًا مطعم البركة 🍗\n\nأريد أن أطلب:\n\n";
    cart.forEach((item) => {
      msg += `• ${item.nameAr} × ${item.qty} = ${item.price * item.qty} EGP\n`;
    });
    msg += `\n💰 الإجمالي: ${total} EGP`;
    if (note.trim()) {
      msg += `\n\n📝 ملاحظات: ${note.trim()}`;
    }
    return encodeURIComponent(msg);
  }

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 32 }}
      className="fixed top-0 right-0 h-full w-full sm:w-[420px] z-[60] bg-white shadow-[−8px_0_40px_rgba(0,0,0,0.18)] flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#ebebeb]">
        <div className="flex items-center gap-3">
          <ShoppingBag className="w-5 h-5 text-[#c1272d]" />
          <h2 className="font-['Sora'] text-lg font-bold text-[#1a1a1a]">
            طلبك
          </h2>
          {itemCount > 0 && (
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#c1272d] text-white text-xs font-bold font-['Sora']">
              {itemCount}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          aria-label="Close cart"
          className="flex items-center justify-center w-9 h-9 rounded-full bg-[#f2f0eb] text-[#4a4a4a] hover:bg-[#e8e5df] transition-colors duration-200"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Cart items */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
            <ShoppingBag className="w-14 h-14 text-[#d0cdc7]" />
            <p className="font-['IBM_Plex_Sans'] text-base text-[#9a9a9a]">
              طلبك فاضي دلوقتي
            </p>
            <p className="font-['IBM_Plex_Sans'] text-sm text-[#b0ada8]">
              ضيف أصناف من القائمة
            </p>
          </div>
        ) : (
          cart.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 40 }}
              className="flex items-center gap-4 p-4 rounded-[12px] bg-[#f9f8f6] border border-[#ebebeb]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-[8px] object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-['Sora'] text-sm font-bold text-[#1a1a1a] leading-snug truncate">
                  {item.nameAr}
                </p>
                <p className="font-['IBM_Plex_Sans'] text-xs text-[#6a6a6a] mt-0.5 truncate">
                  {item.name}
                </p>
                <p className="font-['Sora'] text-sm font-bold text-[#c1272d] mt-1">
                  {item.price * item.qty} EGP
                </p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={() => onRemove(item.id)}
                  aria-label="Remove item"
                  className="text-[#c0bdb8] hover:text-[#c1272d] transition-colors duration-200"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onUpdateQty(item.id, item.qty - 1)}
                    aria-label="Decrease quantity"
                    className="flex items-center justify-center w-7 h-7 rounded-full border border-[#dddad5] bg-white text-[#4a4a4a] hover:border-[#c1272d] hover:text-[#c1272d] transition-all duration-200"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-['Sora'] text-sm font-bold text-[#1a1a1a] w-5 text-center">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => onUpdateQty(item.id, item.qty + 1)}
                    aria-label="Increase quantity"
                    className="flex items-center justify-center w-7 h-7 rounded-full bg-[#c1272d] text-white hover:brightness-105 transition-all duration-200"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Footer: note + total + send */}
      {cart.length > 0 && (
        <div className="px-6 py-5 border-t border-[#ebebeb] space-y-4">
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="ملاحظات إضافية (اختياري) — مثلاً: بدون بصل، حار جداً..."
            rows={2}
            className="w-full resize-none rounded-[10px] border border-[#dddad5] bg-[#f9f8f6] px-4 py-3 font-['IBM_Plex_Sans'] text-sm text-[#1a1a1a] placeholder-[#b0ada8] focus:outline-none focus:border-[#c1272d] transition-colors duration-200"
            dir="rtl"
          />

          <div className="flex items-center justify-between">
            <span className="font-['IBM_Plex_Sans'] text-sm text-[#6a6a6a]">
              الإجمالي ({itemCount} {itemCount === 1 ? "صنف" : "أصناف"})
            </span>
            <span className="font-['Sora'] text-xl font-extrabold text-[#c1272d]">
              {total} EGP
            </span>
          </div>

          <a
            href={`https://wa.me/201234567890?text=${buildWhatsAppMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-[#25D366] text-white font-['IBM_Plex_Sans'] text-base font-semibold shadow-[0_4px_16px_rgba(37,211,102,0.4)] hover:brightness-105 active:scale-[0.98] transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="h-5 w-5 flex-shrink-0" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            أرسل الطلب عبر واتساب
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      )}
    </motion.div>
  );
}
