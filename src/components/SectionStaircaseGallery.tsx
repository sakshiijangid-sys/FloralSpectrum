import { useMemo, useState } from "react";
import { motion } from "motion/react";
import type { ColorSection } from "../constants";
import { getOptimizedImageUrl } from "./FlowerCard";
import FlowerDetailModal from "./FlowerDetailModal";
import StaircaseCarousel, { type StaircaseItem } from "./ui/staircase-carousel";

interface SectionStaircaseGalleryProps {
  section: ColorSection;
}

export default function SectionStaircaseGallery({ section }: SectionStaircaseGalleryProps) {
  const defaultIndex = Math.min(2, Math.max(0, section.flowers.length - 1));
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const items: StaircaseItem[] = useMemo(
    () =>
      section.flowers.map((flower) => ({
        title: flower.name,
        note: flower.funFact,
        src: getOptimizedImageUrl(flower.image, 360, 480, 72),
        alt: flower.name,
      })),
    [section.flowers]
  );

  const accentColor = section.id === "white" ? "#334155" : section.color;
  const activeFlower = section.flowers[activeIndex] ?? null;

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-full rounded-3xl overflow-hidden border border-white/60 bg-white/30 backdrop-blur-xs shadow-xs">
        <StaircaseCarousel
          items={items}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onSelect={() => setIsModalOpen(true)}
          height="clamp(500px, 72svh, 640px)"
          slideWidth="clamp(132px, 16vw, 196px)"
          inactiveScale={0.76}
          step={0.54}
          radius={16}
          bounce={0.12}
          duration={0.8}
          stepDuration={0.6}
          titles
          titleSide="right"
          titleSize="clamp(30px, 3.2vw, 46px)"
          titleAlign="upper"
          titleStyle="italic"
          notes
          noteLabel="Fun Fact"
          controls={false}
          sideArrows={false}
          showHint={false}
          background="transparent"
          color={accentColor}
          fontFamily='"Playfair Display", serif'
          ariaLabel={`${section.name} flowers gallery`}
        />
      </div>

      <FlowerDetailModal
        isOpen={isModalOpen}
        flower={activeFlower}
        section={section}
        index={activeIndex}
        total={section.flowers.length}
        onClose={() => setIsModalOpen(false)}
        onPrev={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
        onNext={() => setActiveIndex((prev) => Math.min(section.flowers.length - 1, prev + 1))}
      />
    </motion.div>
  );
}
