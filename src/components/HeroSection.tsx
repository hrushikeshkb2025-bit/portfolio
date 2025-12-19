import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin';
import { ArrowRight, Sparkles } from 'lucide-react';
import DistortedText from './DistortedText';

gsap.registerPlugin(SplitText, ScrambleTextPlugin);

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const staticTextRef = useRef<HTMLSpanElement>(null);
  const scrambleTextRef = useRef<HTMLSpanElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const button1Ref = useRef<HTMLButtonElement>(null);
  const button2Ref = useRef<HTMLButtonElement>(null);

  const words = [
    { text: "Hrushikesh", color: "#10B981" }, // emerald
    { text: "Developer", color: "#8B5CF6" },  // violet
    { text: "Gamer", color: "#F59E0B" },   // amber
  ];
  const [wordIndex, setWordIndex] = useState(0);

  // ScrambleText effect with looping words
  useEffect(() => {
    const element = scrambleTextRef.current;
    if (!element) return;

    let currentIndex = 0;
    
    const scrambleToNextWord = () => {
      const word = words[currentIndex];
      
      // Update color with transition
      gsap.to(element, {
        color: word.color,
        duration: 0.3,
        ease: 'power2.out',
      });

      // Scramble text animation
      gsap.to(element, {
        duration: 1.2,
        scrambleText: {
          text: word.text,
          chars: "!@#$%^&*()_+{}|:<>?~`-=[]\\;',./ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
          revealDelay: 0.3,
          speed: 0.4,
          newClass: 'scramble-char',
        },
        ease: 'none',
        onComplete: () => {
          // Wait, then scramble to next word
          setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            setWordIndex(currentIndex);
            scrambleToNextWord();
          }, 2500);
        },
      });
    };

    // Initial delay before starting scramble effect
    const initialDelay = setTimeout(() => {
      scrambleToNextWord();
    }, 1500);

    return () => {
      clearTimeout(initialDelay);
      gsap.killTweensOf(element);
    };
  }, []);

  // SplitText cinematic animation for static text
  useEffect(() => {
    const element = staticTextRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const split = new SplitText(element, {
        type: 'chars',
        charsClass: 'split-char',
      });

      const tl = gsap.timeline({ delay: 0.3 });

      // Cinematic character reveal
      tl.fromTo(
        split.chars,
        { 
          opacity: 0, 
          y: 100, 
          rotationX: -90,
          transformOrigin: '50% 50% -50'
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.04,
          ease: 'power4.out',
        }
      );

      // Animate subhead with SplitText
      if (subheadRef.current) {
        const subheadSplit = new SplitText(subheadRef.current, {
          type: 'words',
          wordsClass: 'split-word',
        });
        
        tl.fromTo(
          subheadSplit.words,
          { opacity: 0, y: 30, rotationX: -45 },
          { 
            opacity: 1, 
            y: 0, 
            rotationX: 0,
            duration: 0.6, 
            stagger: 0.05,
            ease: 'power3.out' 
          },
          '-=0.4'
        );
      }

      // Animate buttons
      tl.fromTo(
        buttonsRef.current?.children || [],
        { opacity: 0, y: 20, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
        },
        '-=0.3'
      );
    });

    return () => ctx.revert();
  }, []);

  // Magnetic button effect
  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>, buttonRef: React.RefObject<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  const handleButtonMouseLeave = (buttonRef: React.RefObject<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (!button) return;

    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full overflow-hidden bg-transparent flex items-center justify-center"
    >

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto" data-speed="0.9" data-lag="0.1">
        {/* Title with Typewriter */}
        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tighter mb-6"
          style={{ perspective: '1000px' }}
        >
          {/* Static part with SplitText */}
          <span 
            ref={staticTextRef} 
            className="text-title-dark inline-block"
            style={{ transformStyle: 'preserve-3d' }}
          >
            Hi, I'm{' '}
          </span>
          {/* Scrambled name */}
          <span 
            ref={scrambleTextRef}
            className="font-bold inline-block min-w-[200px]"
            style={{ color: words[0].color }}
          >
            {words[0].text}
          </span>
        </h1>

        {/* Subhead */}
        <DistortedText as="p" intensity={20}>
          <span
            ref={subheadRef}
            className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light tracking-tight mb-12 opacity-0 block"
          >
            I build fast, modern web apps & AI tools.
          </span>
        </DistortedText>

        {/* Buttons */}
        <div ref={buttonsRef} className="flex flex-col sm:flex-row items-center justify-center gap-4" data-speed="0.95">
          <button
            ref={button1Ref}
            onMouseMove={(e) => handleButtonMouseMove(e, button1Ref)}
            onMouseLeave={() => handleButtonMouseLeave(button1Ref)}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium text-base transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
          >
            <Sparkles className="w-4 h-4" />
            Work With Me
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            ref={button2Ref}
            onMouseMove={(e) => handleButtonMouseMove(e, button2Ref)}
            onMouseLeave={() => handleButtonMouseLeave(button2Ref)}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground rounded-full font-medium text-base border border-border transition-all duration-300 hover:bg-accent"
          >
            View Projects
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-hero-bg/50 pointer-events-none" />
    </section>
  );
};

export default HeroSection;
