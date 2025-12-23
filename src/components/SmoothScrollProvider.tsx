import { useEffect, useRef, createContext, useContext, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useIsMobile } from '@/hooks/use-mobile';

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

// Configure ScrollTrigger for mobile
ScrollTrigger.config({ ignoreMobileResize: true });

interface SmoothScrollContextType {
  smoother: ScrollSmoother | null;
}

const SmoothScrollContext = createContext<SmoothScrollContextType>({ smoother: null });

export const useSmoothScroll = () => useContext(SmoothScrollContext);

interface SmoothScrollProviderProps {
  children: ReactNode;
}

const SmoothScrollProvider = ({ children }: SmoothScrollProviderProps) => {
  const smootherRef = useRef<ScrollSmoother | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Skip ScrollSmoother on mobile for native scrolling
    if (isMobile) return;

    // Create ScrollSmoother instance for desktop only
    smootherRef.current = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.5,
      effects: true,
      smoothTouch: false,
      normalizeScroll: false,
    });

    return () => {
      if (smootherRef.current) {
        smootherRef.current.kill();
      }
    };
  }, [isMobile]);

  // On mobile, render children directly for native scrolling
  if (isMobile) {
    return (
      <SmoothScrollContext.Provider value={{ smoother: null }}>
        {children}
      </SmoothScrollContext.Provider>
    );
  }

  return (
    <SmoothScrollContext.Provider value={{ smoother: smootherRef.current }}>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          {children}
        </div>
      </div>
    </SmoothScrollContext.Provider>
  );
};

export default SmoothScrollProvider;
