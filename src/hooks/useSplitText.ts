import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(SplitText, ScrollTrigger);

interface SplitTextOptions {
  type?: 'chars' | 'words' | 'lines' | 'chars,words' | 'chars,lines' | 'words,lines' | 'chars,words,lines';
  animation?: 'fade-up' | 'fade-down' | 'slide-left' | 'slide-right' | 'scale' | 'rotate' | 'cinematic';
  stagger?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  scrollTrigger?: boolean;
  triggerStart?: string;
}

export const useSplitText = (options: SplitTextOptions = {}) => {
  const elementRef = useRef<HTMLElement>(null);
  const splitRef = useRef<SplitText | null>(null);

  const {
    type = 'chars',
    animation = 'cinematic',
    stagger = 0.03,
    duration = 0.8,
    delay = 0,
    ease = 'power4.out',
    scrollTrigger = true,
    triggerStart = 'top 80%',
  } = options;

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      // Create SplitText instance
      splitRef.current = new SplitText(element, {
        type,
        charsClass: 'split-char',
        wordsClass: 'split-word',
        linesClass: 'split-line',
      });

      const targets = type.includes('chars') 
        ? splitRef.current.chars 
        : type.includes('words') 
        ? splitRef.current.words 
        : splitRef.current.lines;

      // Define animation presets
      const getAnimationConfig = () => {
        switch (animation) {
          case 'fade-up':
            return { from: { opacity: 0, y: 40 }, to: { opacity: 1, y: 0 } };
          case 'fade-down':
            return { from: { opacity: 0, y: -40 }, to: { opacity: 1, y: 0 } };
          case 'slide-left':
            return { from: { opacity: 0, x: 50 }, to: { opacity: 1, x: 0 } };
          case 'slide-right':
            return { from: { opacity: 0, x: -50 }, to: { opacity: 1, x: 0 } };
          case 'scale':
            return { from: { opacity: 0, scale: 0.5 }, to: { opacity: 1, scale: 1 } };
          case 'rotate':
            return { from: { opacity: 0, rotationX: -90, y: 20 }, to: { opacity: 1, rotationX: 0, y: 0 } };
          case 'cinematic':
          default:
            return { 
              from: { opacity: 0, y: 100, rotationX: -90, transformOrigin: '50% 50% -50' }, 
              to: { opacity: 1, y: 0, rotationX: 0 } 
            };
        }
      };

      const { from, to } = getAnimationConfig();

      // Set initial state
      gsap.set(targets, from);

      // Create animation
      const animationConfig = {
        ...to,
        duration,
        stagger,
        delay,
        ease,
      };

      if (scrollTrigger) {
        gsap.to(targets, {
          ...animationConfig,
          scrollTrigger: {
            trigger: element,
            start: triggerStart,
            toggleActions: 'play none none none',
          },
        });
      } else {
        gsap.to(targets, animationConfig);
      }
    });

    return () => {
      ctx.revert();
      if (splitRef.current) {
        splitRef.current.revert();
      }
    };
  }, [type, animation, stagger, duration, delay, ease, scrollTrigger, triggerStart]);

  return elementRef;
};

export default useSplitText;
