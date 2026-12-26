import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import type { ColorSection, Flower } from "../constants";
import { getOptimizedImageUrl } from "./FlowerCard";

interface FlowerDetailModalProps {
  isOpen: boolean;
  flower: Flower | null;
  section: ColorSection | null;
  index: number;
  total: number;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export default function FlowerDetailModal({
  isOpen,
  flower,
  section,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: FlowerDetailModalProps) {
  const [imgError, setImgError] = useState(false);

  const imageUrl = flower ? getOptimizedImageUrl(flower.image, 660, 880, 80) : "";

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft" && onPrev) onPrev();
      else if (e.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onPrev, onNext]);

  const accentColor = section?.id === "white" ? "#334155" : section?.color || "#800000";
  const hasPrev = Boolean(onPrev && index > 0);
  const hasNext = Boolean(onNext && index < total - 1);

  const modalContent = (
    <AnimatePresence>
      {isOpen && flower && section && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="flower-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-stone-950/45 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal Card — asymmetric editorial split */}
          <motion.div
            className="relative z-10 w-full max-w-4xl max-h-[90svh] overflow-hidden rounded-3xl bg-white/95 shadow-2xl border border-white/70 grid grid-cols-1 md:grid-cols-[1.1fr_1fr]"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close flower details"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/85 backdrop-blur-md border border-stone-200/70 flex items-center justify-center text-stone-600 hover:text-stone-900 hover:scale-105 transition-all cursor-pointer shadow-xs"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Portrait Image Side — static frame without zoom/blur animations */}
            <div
              className="relative w-full aspect-[4/3] md:aspect-auto md:h-[560px] max-h-[42svh] md:max-h-[82svh] overflow-hidden"
              style={{
                backgroundColor: section.id === "white" ? "#f4f4f5" : `${section.color}14`,
              }}
            >
              {imgError ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-stone-100">
                  <ImageOff className="w-10 h-10 text-stone-400 mb-3" />
                  <span className="font-serif italic text-stone-500 text-lg">{flower.name}</span>
                </div>
              ) : (
                <img
                  src={imageUrl}
                  alt={flower.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover block"
                />
              )}

              {/* Subtle color tag in top-left corner */}
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/85 backdrop-blur-md border border-white/70 shadow-xs">
                <span
                  className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: accentColor }}
                >
                  {section.name}
                </span>
              </div>
            </div>

            {/* Details Side */}
            <div className="p-7 sm:p-10 flex flex-col justify-between overflow-y-auto no-scrollbar">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="w-6 h-[1.5px] rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.24em] text-stone-400">
                    Specimen {index + 1 < 10 ? `0${index + 1}` : index + 1} of{" "}
                    {total < 10 ? `0${total}` : total}
                  </span>
                </div>

                <h3
                  id="flower-modal-title"
                  className="font-serif italic text-3xl sm:text-4xl lg:text-5xl leading-[1.08] tracking-tight mb-5"
                  style={{ color: accentColor }}
                >
                  {flower.name}
                </h3>

                <p className="text-sm sm:text-base text-stone-600 leading-relaxed font-light mb-8">
                  {flower.description}
                </p>

                <div
                  className="p-5 rounded-2xl border border-stone-200/70"
                  style={{
                    backgroundColor: section.id === "white" ? "#f8fafc" : `${section.color}0D`,
                  }}
                >
                  <div className="flex items-center mb-2">
                    <span
                      className="text-[10px] uppercase tracking-[0.22em] font-bold"
                      style={{ color: accentColor }}
                    >
                      Botanical Note
                    </span>
                  </div>
                  <p className="text-sm italic text-stone-700 font-medium leading-relaxed">
                    {flower.funFact}
                  </p>
                </div>
              </div>

              {(onPrev || onNext) && total > 1 && (
                <div className="mt-8 pt-5 border-t border-stone-200/70 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onPrev}
                    disabled={!hasPrev}
                    aria-label="Previous flower"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-stone-200/80 text-stone-600 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-default transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    disabled={!hasNext}
                    aria-label="Next flower"
                    className="w-10 h-10 rounded-full flex items-center justify-center border border-stone-200/80 text-stone-600 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-default transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
