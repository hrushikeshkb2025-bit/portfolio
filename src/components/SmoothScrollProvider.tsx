import { useEffect, useRef, createContext, useContext, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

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

  useEffect(() => {
    // Create ScrollSmoother instance
    smootherRef.current = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.5,           // Smoothness factor (1 = normal, 2 = very smooth)
      effects: true,         // Enable data-speed and data-lag attributes
      smoothTouch: 0.1,      // Light touch smoothing for mobile
      normalizeScroll: true, // Prevent address bar issues on mobile
    });

    return () => {
      if (smootherRef.current) {
        smootherRef.current.kill();
      }
    };
  }, []);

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
