/*
 * From Uiverse.io by yaroslavas2001 - https://uiverse.io/yaroslavas2001/lovely-fox-50
 * MIT License, Copyright (c) yaroslavas2001 (Iaroslava)
 */
import React, { useRef, useEffect, useState, useCallback } from 'react';
import './GooeyNav.css';

export interface GooeyNavItem {
  label: string;
  href: string;
  id?: string;
  color?: string;
  bgLight?: string;
}

export interface GooeyNavProps {
  items: GooeyNavItem[];
  animationTime?: number;
  particleCount?: number;
  particleDistances?: [number, number];
  particleR?: number;
  timeVariance?: number;
  colors?: number[];
  initialActiveIndex?: number;
  activeIndex?: number;
  onItemClick?: (item: GooeyNavItem, index: number) => void;
  activeColor?: string;
}

const FLOWER_SLOTS = ['fn-flower1', 'fn-flower2', 'fn-flower3', 'fn-flower4', 'fn-flower5', 'fn-flower6'] as const;
const PETAL_SLOTS = ['fn-one', 'fn-two', 'fn-three', 'fn-four'] as const;

const GooeyNav: React.FC<GooeyNavProps> = ({
  items,
  initialActiveIndex = 0,
  activeIndex: controlledActiveIndex,
  onItemClick,
  activeColor
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLUListElement>(null);
  const liRefs = useRef<(HTMLLIElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);
  const [internalActiveIndex, setInternalActiveIndex] = useState(initialActiveIndex);

  const activeIndex = controlledActiveIndex !== undefined ? controlledActiveIndex : internalActiveIndex;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;

  const makeBloomParticles = useCallback((container: HTMLElement, color: string) => {
    // Spawn 8 delicate, silky spore particles that radiate outward smoothly
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI + (Math.random() * 0.3 - 0.15);
      const dist = 20 + Math.random() * 22;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      const size = 3 + Math.random() * 3.5;

      const p = document.createElement('span');
      p.className = 'nav-bloom-particle';
      p.style.setProperty('--dx', `${dx.toFixed(1)}px`);
      p.style.setProperty('--dy', `${dy.toFixed(1)}px`);
      p.style.setProperty('--size', `${size.toFixed(1)}px`);
      p.style.setProperty('--p-color', color);

      container.appendChild(p);
      setTimeout(() => {
        if (container.contains(p)) {
          container.removeChild(p);
        }
      }, 550);
    }
  }, []);

  const updateIndicatorPosition = useCallback((element: HTMLElement) => {
    if (!containerRef.current || !indicatorRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const pos = element.getBoundingClientRect();

    const x = pos.x - containerRect.x;
    const y = pos.y - containerRect.y;

    indicatorRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    indicatorRef.current.style.width = `${pos.width}px`;
    indicatorRef.current.style.height = `${pos.height}px`;
    indicatorRef.current.style.opacity = '1';
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLElement>, index: number) => {
    e.preventDefault();
    const item = items[index];
    const liEl = (e.currentTarget.closest('li') || e.currentTarget) as HTMLElement;

    if (controlledActiveIndex === undefined) {
      setInternalActiveIndex(index);
    }

    if (liEl) {
      updateIndicatorPosition(liEl);
      if (particlesRef.current) {
        const pColor = item?.id === 'white' ? '#FFFFFF' : (item?.color || activeColor || '#800000');
        makeBloomParticles(particlesRef.current, pColor);
      }
    }

    if (onItemClick && item) {
      onItemClick(item, index);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const liEl = (e.currentTarget.closest('li') || e.currentTarget) as HTMLElement;
      if (liEl) {
        handleClick(e as unknown as React.MouseEvent<HTMLElement>, index);
      }
    }
  };

  const prevIndexRef = useRef(activeIndex);

  // Update pill position & particles in O(1) using cached liRefs
  useEffect(() => {
    if (!containerRef.current) return;
    if (activeIndex < 0 || activeIndex >= items.length) {
      if (indicatorRef.current) {
        indicatorRef.current.style.opacity = '0';
      }
      prevIndexRef.current = -1;
      return;
    }

    const activeLi = liRefs.current[activeIndex];
    if (activeLi) {
      updateIndicatorPosition(activeLi);

      // Delicate bloom when active index changes via scroll or click
      if (prevIndexRef.current !== activeIndex && particlesRef.current) {
        const currentItem = items[activeIndex];
        const pColor = currentItem?.id === 'white' ? '#FFFFFF' : (currentItem?.color || activeColor || '#800000');
        makeBloomParticles(particlesRef.current, pColor);
        prevIndexRef.current = activeIndex;
      }

      // Smoothly bring active button into view on mobile or narrow viewports
      const navElement = navRef.current?.parentElement;
      if (navElement && navElement.scrollWidth > navElement.clientWidth) {
        const targetLeft = activeLi.offsetLeft - (navElement.clientWidth / 2) + (activeLi.clientWidth / 2);
        navElement.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: 'smooth'
        });
      }
    }
  }, [activeIndex, items, activeColor, makeBloomParticles, updateIndicatorPosition]);

  // Mount ResizeObserver and horizontal nav scroll listener once
  useEffect(() => {
    const container = containerRef.current;
    const navElement = navRef.current?.parentElement;
    if (!container) return;

    const syncIndicator = () => {
      const idx = activeIndexRef.current;
      if (idx < 0) return;
      const currentActiveLi = liRefs.current[idx];
      if (currentActiveLi) {
        updateIndicatorPosition(currentActiveLi);
      }
    };

    navElement?.addEventListener('scroll', syncIndicator, { passive: true });
    const resizeObserver = new ResizeObserver(syncIndicator);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
      navElement?.removeEventListener('scroll', syncIndicator);
    };
  }, [updateIndicatorPosition]);

  const activeItemObj = activeIndex >= 0 ? items[activeIndex] : null;
  const isWhiteActive = activeItemObj?.id === 'white';

  return (
    <div 
      className="gooey-nav-container" 
      ref={containerRef}
      data-active-id={activeItemObj?.id || ''}
      style={{
        '--active-pill-color': isWhiteActive ? '#000000' : (activeColor || (activeItemObj?.color ?? '#800000')),
        '--active-pill-bg': isWhiteActive ? '#FFFFFF' : 'rgba(255, 255, 255, 0.95)'
      } as React.CSSProperties}
    >
      {/* Sliding hardware-accelerated indicator pill */}
      <div 
        className="nav-sliding-indicator" 
        ref={indicatorRef}
        aria-hidden="true"
      >
        <div className="indicator-pill" />
        <div className="indicator-particles" ref={particlesRef} />
      </div>

      <nav>
        <ul ref={navRef}>
          {items.map((item, index) => (
            <li 
              key={item.id || item.href || index}
              ref={(el) => {
                liRefs.current[index] = el;
              }}
              data-id={item.id}
              data-index={index}
              className={activeIndex === index ? 'active' : ''}
              style={{
                '--item-color': item.color || '#800000',
                '--item-bg-light': item.bgLight || 'rgba(255, 255, 255, 0.95)'
              } as React.CSSProperties}
            >
              <a 
                href={item.href}
                className="fn-btn"
                onClick={e => handleClick(e, index)} 
                onKeyDown={e => handleKeyDown(e, index)}
              >
                <span className="fn-wrapper">
                  <span className="fn-text">{item.label}</span>
                  {FLOWER_SLOTS.map(flowerClass => (
                    <span
                      key={flowerClass}
                      className={`fn-flower ${flowerClass}`}
                      aria-hidden="true"
                    >
                      {PETAL_SLOTS.map(petalClass => (
                        <span key={petalClass} className={`fn-petal ${petalClass}`} />
                      ))}
                    </span>
                  ))}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default GooeyNav;
