import { useEffect, useRef, createContext, useContext, ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother'; // Ensure this is from 'gsap/dist/ScrollSmoother' if using the paid tgz
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the plugins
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
      smooth: 1.5,           // Desktop smoothness (Keep this high if you like)
      effects: true,         // Parallax effects
      
      // --- MOBILE FIXES ---
      // 1. Disable JS smoothing on touch devices. 
      // This lets the iPhone/Android native physics handle the scroll (much smoother).
      smoothTouch: false, 
      
      // 2. Disable scroll normalization. 
      // While it stops address bar resizing, it often makes scrolling feel "stuck" or "jittery".
      normalizeScroll: false, 
      
      // 3. Optional: Ignore mobile resize events to prevent jumps when the address bar hides
      ignoreMobileResize: true, 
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
