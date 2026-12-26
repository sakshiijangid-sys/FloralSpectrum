import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FLOWER_SECTIONS } from "./constants";
import FloatingPetals from "./components/FloatingPetals";
import GooeyNav, { type GooeyNavItem } from "./components/GooeyNav";
import HeroSection from "./components/HeroSection";
import SectionStaircaseGallery from "./components/SectionStaircaseGallery";

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("");
  const [currentBg, setCurrentBg] = useState("#FFFFFF");
  const [currentColor, setCurrentColor] = useState("#800000"); // Maroon default
  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001
  });

  const rawGlowX = useTransform(scrollYProgress, [0, 1], ["-5%", "105%"]);
  const headerGlowX = useSpring(rawGlowX, {
    stiffness: 70,
    damping: 24
  });

  const headerBg = useTransform(
    scrollY, 
    [0, 80], 
    ["rgba(255, 255, 255, 0.72)", "rgba(255, 255, 255, 0.94)"]
  );
  const headerBlur = useTransform(
    scrollY, 
    [0, 80], 
    ["blur(10px)", "blur(18px)"]
  );

  const sectionById = useMemo(() => {
    const map = new Map<string, (typeof FLOWER_SECTIONS)[number]>();
    for (let i = 0; i < FLOWER_SECTIONS.length; i++) {
      map.set(FLOWER_SECTIONS[i].id, FLOWER_SECTIONS[i]);
    }
    return map;
  }, []);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const activeIdRef = useRef<string>("");

  const applySection = useCallback(
    (id: string) => {
      if (activeIdRef.current === id) return;
      activeIdRef.current = id;
      if (!id) {
        setActiveSection("");
        setCurrentBg("#FFFFFF");
        setCurrentColor("#800000");
        return;
      }
      const section = sectionById.get(id);
      if (section) {
        setActiveSection(section.id);
        setCurrentBg(section.bgLight);
        setCurrentColor(section.id === "white" ? "#000000" : section.color);
      }
    },
    [sectionById]
  );

  // O(1) IntersectionObserver section tracking instead of per-scroll getBoundingClientRect loops
  useEffect(() => {
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size === 0) {
          if (window.scrollY < 450) {
            applySection("");
          }
          return;
        }

        // Pick the intersecting section with the strongest visibility in the active band
        let bestId = "";
        let bestRatio = -1;
        visibleRatios.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });

        if (bestId) applySection(bestId);
      },
      {
        rootMargin: "-140px 0px -55% 0px",
        threshold: [0, 0.15, 0.35, 0.6],
      }
    );

    const els = sectionRefs.current;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (el) observer.observe(el);
    }

    // Lightweight rAF-gated guard for very top (hero) and very bottom (footer)
    let ticking = false;
    const handleBoundary = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const firstEl = sectionRefs.current[0];
        if (firstEl && window.scrollY + 220 < firstEl.offsetTop) {
          applySection("");
          return;
        }
        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 280
        ) {
          applySection(FLOWER_SECTIONS[FLOWER_SECTIONS.length - 1].id);
        }
      });
    };

    window.addEventListener("scroll", handleBoundary, { passive: true });
    handleBoundary();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleBoundary);
    };
  }, [applySection]);

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  }, []);

  const navItems = useMemo<GooeyNavItem[]>(
    () =>
      FLOWER_SECTIONS.map((section) => ({
        label: section.name,
        href: `#${section.id}`,
        id: section.id,
        color: section.id === "white" ? "#000000" : section.color,
      })),
    []
  );

  const handleNavItemClick = useCallback(
    (item: GooeyNavItem) => {
      if (item.id) scrollToSection(item.id);
    },
    [scrollToSection]
  );

  const activeNavIndex = useMemo(
    () => (activeSection ? FLOWER_SECTIONS.findIndex((s) => s.id === activeSection) : -1),
    [activeSection]
  );

  return (
    <div className="min-h-screen font-sans text-dark-maroon selection:bg-maroon/20 selection:text-dark-maroon relative transition-colors duration-1000">
      {/* Dynamic Background Layer */}
      <div 
        className="fixed inset-0 z-[-1] transition-colors duration-1000 ease-in-out pointer-events-none"
        style={{ backgroundColor: currentBg }}
      />

      {/* Interactive Floating Petal Particles */}
      <FloatingPetals accentColor={currentColor} />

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
        className="fixed top-0 left-0 right-0 z-40 border-b border-rose-200/70 shadow-xs overflow-visible transition-[border-color,box-shadow] duration-500"
        style={{
          backgroundColor: headerBg,
          backdropFilter: headerBlur,
          WebkitBackdropFilter: headerBlur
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

        <nav 
          className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-center relative z-10 w-full overflow-visible"
        >
          <div className="w-full min-w-0 flex justify-center items-center h-full overflow-visible">
            <GooeyNav
              items={navItems}
              activeIndex={activeNavIndex}
              onItemClick={handleNavItemClick}
              activeColor={currentColor}
            />
          </div>
        </nav>
      </motion.header>

      {/* Hero Section */}
      <div className="relative z-10">
        <HeroSection currentColor={currentColor} />
      </div>

      {/* Main Content Sections */}
      <main className="relative z-10">
        {FLOWER_SECTIONS.map((section, sectionIdx) => (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => {
              sectionRefs.current[sectionIdx] = el;
            }}
            className="py-32 px-8 sm:px-12 lg:px-20 border-b border-rose-100 bg-transparent"
            style={{
              contentVisibility: sectionIdx > 0 ? "auto" : "visible",
              containIntrinsicSize: "1px 860px",
            }}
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

                <SectionStaircaseGallery section={section} />
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer 
        className="w-full border-t border-rose-100/70 relative z-10 overflow-hidden flex flex-col items-center justify-start pt-[4%] sm:pt-[5%] md:pt-[6%]"
        style={{
          backgroundImage: "url('/wildflower-border.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "bottom center",
          backgroundSize: "100% 100%",
          aspectRatio: "740 / 310"
        }}
      >
        <div className="w-full max-w-4xl mx-auto text-center px-6 relative z-10 pointer-events-none">
          <p 
            className="font-cursive text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light italic transition-colors duration-1000 drop-shadow-xs" 
            style={{ color: currentColor }}
          >
            Thank you for visiting
          </p>
        </div>
      </footer>
    </div>
  );
}
