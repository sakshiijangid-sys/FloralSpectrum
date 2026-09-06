import { motion, useScroll, useSpring, useTransform, type Variants } from "motion/react";
import { 
  Sparkles,
  ChevronUp
} from "lucide-react";
import { useEffect, useState } from "react";
import { FLOWER_SECTIONS } from "./constants";
import GooeyNav from "./components/GooeyNav";
import FlowerCard from "./components/FlowerCard";

const cardsContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

const flowerCardVariants: Variants = {
  hidden: { 
    opacity: 0, 
    y: 36, 
    scale: 0.95,
    filter: "blur(4px)",
  },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 18,
      mass: 0.75,
    },
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [currentBg, setCurrentBg] = useState("#FFFFFF");
  const [currentColor, setCurrentColor] = useState("#800000"); // Maroon default
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const headerGlowX = useTransform(scrollYProgress, [0, 1], ["-10%", "110%"]);
  const headerBgOpacity = useTransform(scrollY, [0, 80], [0.65, 0.92]);
  const headerBlur = useTransform(scrollY, [0, 80], ["8px", "16px"]);

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);

      const firstSection = document.getElementById(FLOWER_SECTIONS[0].id);
      const firstRect = firstSection?.getBoundingClientRect();

      // If user is at top / hero section before reaching Pink Petals section heading
      if (firstRect && firstRect.top > 300) {
        setActiveSection("");
        setCurrentBg("#FFFFFF");
        setCurrentColor("#800000");
        return;
      }

      const sections = FLOWER_SECTIONS.map(s => document.getElementById(s.id));
      const current = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top >= -350 && rect.top <= 350;
      });

      if (current) {
        setActiveSection(current.id);
        const sectionData = FLOWER_SECTIONS.find(s => s.id === current.id);
        if (sectionData) {
          setCurrentBg(sectionData.bgLight);
          setCurrentColor(sectionData.id === 'white' ? '#000000' : sectionData.color);
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const navItems = FLOWER_SECTIONS.map(section => ({
    label: section.name,
    href: `#${section.id}`,
    id: section.id,
    color: section.id === 'white' ? '#000000' : section.color
  }));

  const activeNavIndex = activeSection ? FLOWER_SECTIONS.findIndex(s => s.id === activeSection) : -1;
  const currentSectionData = activeNavIndex >= 0 ? FLOWER_SECTIONS[activeNavIndex] : null;

  return (
    <div className="min-h-screen font-sans text-dark-maroon selection:bg-maroon/20 selection:text-dark-maroon relative transition-colors duration-1000">
      {/* Dynamic Background Layer */}
      <div 
        className="fixed inset-0 z-[-1] transition-colors duration-1000 ease-in-out pointer-events-none"
        style={{ backgroundColor: currentBg }}
      />

      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left transition-colors duration-1000"
        style={{ 
          scaleX, 
          backgroundColor: currentColor,
          boxShadow: `0 0 10px ${currentColor}`
        }}
      />

      {/* Header */}
      <motion.header 
        className="fixed top-0 left-0 right-0 z-40 border-b border-rose-200/70 shadow-xs transition-colors duration-1000 overflow-visible"
        style={{
          backgroundColor: `rgba(255, 255, 255, ${headerBgOpacity.get()})`,
          backdropFilter: `blur(${headerBlur.get()})`
        }}
      >
        {/* Ambient Animated Light Aura spreading across header */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div 
            className="absolute -top-8 w-72 h-24 rounded-full blur-2xl opacity-35 transition-colors duration-1000"
            style={{ 
              left: headerGlowX,
              backgroundColor: currentColor 
            }}
          />
          <div 
            className="absolute inset-x-0 bottom-0 h-[1.5px] opacity-40 transition-colors duration-1000"
            style={{
              background: `linear-gradient(90deg, transparent, ${currentColor}, transparent)`
            }}
          />
        </div>

        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4 relative z-10 overflow-visible">
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-baseline gap-2.5">
              <span 
                className="text-3xl sm:text-4xl tracking-wide transition-colors duration-1000 select-none cursor-pointer"
                style={{ 
                  fontFamily: '"Fleur De Leah", cursive',
                  color: currentColor
                }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                Floral Spectrum
              </span>
              {currentSectionData && (
                <motion.span 
                  key={activeSection}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className="hidden lg:inline-flex items-center gap-1.5 text-[10px] uppercase font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-white/80 border border-rose-200/60 shadow-2xs font-semibold"
                  style={{ color: currentColor }}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  {currentSectionData.name} Phase
                </motion.span>
              )}
            </div>
          </div>

          <div className="flex-1 flex justify-end overflow-visible">
            <GooeyNav
              items={navItems}
              activeIndex={activeNavIndex}
              onItemClick={(item) => {
                if (item.id) {
                  scrollToSection(item.id);
                }
              }}
              particleCount={16}
              particleDistances={[80, 10]}
              particleR={100}
              animationTime={500}
              timeVariance={250}
              colors={[1, 2, 3, 4, 5]}
              activeColor={currentColor}
            />
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-8 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-4xl"
        >
          <h1 className="font-serif italic text-6xl sm:text-8xl mb-8 leading-tight">
            The Soft <br /> <span className="not-italic font-fleur text-7xl sm:text-9xl font-normal tracking-wide transition-colors duration-1000 inline-block mt-1" style={{ color: currentColor, fontFamily: '"Fleur De Leah", cursive' }}>Elegance of Blooms</span>
          </h1>
        </motion.div>
      </section>

      {/* Main Content Sections */}
      <main>
        {FLOWER_SECTIONS.map((section, sectionIdx) => (
          <section
            key={section.id}
            id={section.id}
            className="py-32 px-8 sm:px-12 lg:px-20 border-b border-rose-100 bg-transparent"
          >
            <div className="max-w-7xl mx-auto">
              <div className="lg:grid lg:grid-cols-[1fr,1.5fr] lg:gap-20 items-start mb-20">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="mb-12 lg:mb-0"
                >
                  <div 
                    className="w-10 h-[2px] mb-6 transition-colors duration-1000" 
                    style={{ backgroundColor: section.color }} 
                  />
                  <span className="text-[10px] font-mono tracking-[0.3em] text-rose-300 uppercase mb-3 block">
                    Phase {sectionIdx + 1 < 10 ? `0${sectionIdx + 1}` : sectionIdx + 1}
                  </span>
                  <h2 
                    className={`text-6xl sm:text-7xl lg:text-8xl mb-6 font-normal tracking-wide leading-tight ${section.id === 'white' ? 'text-slate-400' : ''}`} 
                    style={{ 
                      fontFamily: '"Fleur De Leah", cursive',
                      color: section.id === 'white' ? undefined : section.color 
                    }}
                  >
                    {section.name} Petals
                  </h2>
                </motion.div>

                <motion.div 
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-4 lg:pt-0"
                  variants={cardsContainerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.08 }}
                >
                  {section.flowers.map((flower, idx) => (
                    <FlowerCard
                      key={`${section.id}-${flower.name}-${idx}`}
                      flower={flower}
                      section={section}
                      index={idx}
                      variants={flowerCardVariants}
                    />
                  ))}
                </motion.div>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="py-20 px-8 border-t border-rose-100">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-cursive text-4xl sm:text-5xl mb-6 font-light italic transition-colors duration-1000" style={{ color: currentColor }}>
            Thank you for visiting
          </p>
          <div className="w-12 h-[1px] bg-rose-200 mx-auto mb-10" />
          <div className="flex justify-center items-center gap-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-rose-400 font-medium">Floral Spectrum</span>
            <div className="w-1 h-1 rounded-full transition-colors duration-1000" style={{ backgroundColor: currentColor }} />
            <span className="text-[10px] uppercase tracking-[0.4em] text-rose-400 font-medium">Botanical Study</span>
          </div>
        </div>
      </footer>

      {/* Scroll Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 bg-white text-maroon rounded-full shadow-2xl flex items-center justify-center border border-rose-100 hover:bg-soft-pink transition-all duration-300"
        >
          <ChevronUp className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}
