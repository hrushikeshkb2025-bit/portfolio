import { useRef, useEffect, useState } from 'react';
import  gsap  from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import selfie from '@/assets/selfie.jpeg';
import DistortedText from './DistortedText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const shardClipPaths = [
  'polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)', // Top Left quadrant
  'polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)', // Top Right quadrant
  'polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)', // Bottom Left quadrant
  'polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)', // Bottom Right quadrant
];

const initialStates = [
  { x: -60, y: -60, rotation: -15, opacity: 0 },
  { x: 60, y: -60, rotation: 15, opacity: 0 },
  { x: -60, y: 60, rotation: -10, opacity: 0 },
  { x: 60, y: 60, rotation: 10, opacity: 0 },
];

const AboutFractured = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subheadingRef = useRef<HTMLParagraphElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const glitchLayersRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const glitchTimelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate shards reassembly
      shardRefs.current.forEach((shard, index) => {
        if (!shard) return;

        gsap.fromTo(
          shard,
          initialStates[index],
          {
            x: 0,
            y: 0,
            rotation: 0,
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: 'elastic.out(1, 0.5)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
            delay: index * 0.1,
          }
        );
      });

      // SplitText cinematic animation for heading
      if (headingRef.current) {
        const headingSplit = new SplitText(headingRef.current, {
          type: 'chars',
          charsClass: 'split-char',
        });

        gsap.fromTo(
          headingSplit.chars,
          { opacity: 0, y: 80, rotationX: -90, transformOrigin: '50% 50% -30' },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.7,
            stagger: 0.03,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // SplitText for subheading
      if (subheadingRef.current) {
        const subheadSplit = new SplitText(subheadingRef.current, {
          type: 'words',
          wordsClass: 'split-word',
        });

        gsap.fromTo(
          subheadSplit.words,
          { opacity: 0, y: 40, rotationX: -45 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: subheadingRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Remaining text animation
      if (textRef.current) {
        const elements = textRef.current.querySelectorAll('.animate-text');
        gsap.fromTo(
          elements,
          { opacity: 0, x: 50 },
          {
            opacity: 1,
            x: 0,
            duration: 1,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Enhanced glitch effect on hover
  useEffect(() => {
    if (!isHovering) {
      glitchLayersRef.current.forEach((layer) => {
        if (layer) {
          gsap.set(layer, { x: 0, y: 0, opacity: 0, scaleX: 1 });
        }
      });
      shardRefs.current.forEach((shard) => {
        if (shard) {
          gsap.set(shard, { skewX: 0, skewY: 0, x: 0, filter: 'brightness(1)' });
        }
      });
      if (glitchTimelineRef.current) {
        glitchTimelineRef.current.kill();
      }
      return;
    }

    const createGlitchTimeline = () => {
      const tl = gsap.timeline({ repeat: -1 });
      
      // Intense RGB split + horizontal shift
      tl.to(glitchLayersRef.current[0], {
        x: gsap.utils.random(-15, 15),
        y: gsap.utils.random(-3, 3),
        opacity: 0.9,
        scaleX: gsap.utils.random(0.98, 1.02),
        duration: 0.04,
        ease: 'power4.inOut',
      })
      .to(glitchLayersRef.current[1], {
        x: gsap.utils.random(-15, 15),
        y: gsap.utils.random(-3, 3),
        opacity: 0.9,
        scaleX: gsap.utils.random(0.98, 1.02),
        duration: 0.04,
        ease: 'power4.inOut',
      }, '<')
      // Shard distortion
      .to(shardRefs.current, {
        skewX: gsap.utils.random(-5, 5),
        skewY: gsap.utils.random(-2, 2),
        x: () => gsap.utils.random(-4, 4),
        duration: 0.03,
        stagger: 0.01,
      }, '<')
      // Flash effect
      .to(shardRefs.current, {
        filter: 'brightness(1.3)',
        duration: 0.02,
      })
      .to(shardRefs.current, {
        filter: 'brightness(1)',
        duration: 0.02,
      })
      // Quick reset
      .to(glitchLayersRef.current, {
        x: 0,
        y: 0,
        opacity: 0,
        scaleX: 1,
        duration: 0.08,
      })
      .to(shardRefs.current, {
        skewX: 0,
        skewY: 0,
        x: 0,
        duration: 0.08,
      }, '<')
      // Random pause
      .to({}, { duration: gsap.utils.random(0.1, 0.25) })
      // Second intense glitch burst
      .to(glitchLayersRef.current[0], {
        x: gsap.utils.random(-20, 20),
        opacity: 1,
        duration: 0.02,
      })
      .to(glitchLayersRef.current[1], {
        x: gsap.utils.random(-20, 20),
        opacity: 1,
        duration: 0.02,
      }, '<')
      .to(shardRefs.current[0], { x: -8, duration: 0.02 }, '<')
      .to(shardRefs.current[3], { x: 8, duration: 0.02 }, '<')
      .to(shardRefs.current, {
        filter: 'brightness(0.7)',
        duration: 0.01,
      })
      .to(shardRefs.current, {
        filter: 'brightness(1.5)',
        duration: 0.01,
      })
      .to(shardRefs.current, {
        filter: 'brightness(1)',
        duration: 0.02,
      })
      // Reset all
      .to([...glitchLayersRef.current, ...shardRefs.current], {
        x: 0,
        y: 0,
        opacity: (i) => i < 2 ? 0 : 1,
        scaleX: 1,
        skewX: 0,
        skewY: 0,
        duration: 0.06,
      })
      // Longer pause before next cycle
      .to({}, { duration: gsap.utils.random(0.3, 0.6) });

      return tl;
    };

    glitchTimelineRef.current = createGlitchTimeline();

    return () => {
      if (glitchTimelineRef.current) {
        glitchTimelineRef.current.kill();
      }
    };
  }, [isHovering]);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 bg-muted/30 relative z-10"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Fractured Image - Left Side */}
          <div className="flex justify-center lg:justify-start">
            <div 
              ref={imageContainerRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full overflow-hidden cursor-pointer"
              data-speed="0.8"
              data-lag="0.2"
            >
              {/* Main shards */}
              {shardClipPaths.map((clipPath, index) => (
                <div
                  key={index}
                  ref={(el) => (shardRefs.current[index] = el)}
                  className="absolute inset-0"
                  style={{ clipPath }}
                >
                  <img
                    src={selfie}
                    alt="Hrushikesh"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
              
              {/* Glitch RGB layers */}
              <div
                ref={(el) => (glitchLayersRef.current[0] = el)}
                className="absolute inset-0 rounded-full overflow-hidden pointer-events-none opacity-0"
                style={{ 
                  mixBlendMode: 'screen',
                }}
              >
                <img
                  src={selfie}
                  alt=""
                  className="w-full h-full object-cover object-top"
                  style={{ filter: 'url(#cyan-filter)' }}
                />
              </div>
              <div
                ref={(el) => (glitchLayersRef.current[1] = el)}
                className="absolute inset-0 rounded-full overflow-hidden pointer-events-none opacity-0"
                style={{ 
                  mixBlendMode: 'screen',
                }}
              >
                <img
                  src={selfie}
                  alt=""
                  className="w-full h-full object-cover object-top"
                  style={{ filter: 'url(#red-filter)' }}
                />
              </div>

              {/* SVG filters for RGB split */}
              <svg className="absolute w-0 h-0">
                <defs>
                  <filter id="cyan-filter">
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0
                              0 1 0 0 0
                              0 0 1 0 0
                              0 0 0 1 0"
                    />
                  </filter>
                  <filter id="red-filter">
                    <feColorMatrix
                      type="matrix"
                      values="1 0 0 0 0
                              0 0 0 0 0
                              0 0 0 0 0
                              0 0 0 1 0"
                    />
                  </filter>
                </defs>
              </svg>

              {/* Scanlines overlay */}
              {isHovering && (
                <>
                  <div 
                    className="absolute inset-0 pointer-events-none rounded-full overflow-hidden"
                    style={{
                      background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px)',
                    }}
                  />
                  {/* Noise overlay */}
                  <div 
                    className="absolute inset-0 pointer-events-none rounded-full overflow-hidden opacity-30"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
                      animation: 'noise 0.2s steps(10) infinite',
                    }}
                  />
                  {/* Horizontal glitch bars */}
                  <div 
                    className="absolute inset-0 pointer-events-none rounded-full overflow-hidden"
                    style={{
                      background: 'linear-gradient(transparent 0%, transparent 45%, rgba(0, 255, 255, 0.1) 45%, rgba(0, 255, 255, 0.1) 48%, transparent 48%, transparent 52%, rgba(255, 0, 100, 0.1) 52%, rgba(255, 0, 100, 0.1) 55%, transparent 55%)',
                      animation: 'glitchBars 0.3s linear infinite',
                    }}
                  />
                  {/* Vignette effect */}
                  <div 
                    className="absolute inset-0 pointer-events-none rounded-full"
                    style={{
                      background: 'radial-gradient(circle, transparent 50%, rgba(0,0,0,0.4) 100%)',
                    }}
                  />
                </>
              )}
            </div>
          </div>

          {/* Text Content - Right Side */}
          <div ref={textRef} className="space-y-6">
            <DistortedText as="h2" intensity={35}>
              <span 
                ref={headingRef}
                className="text-4xl lg:text-5xl font-bold text-foreground leading-tight block"
                style={{ perspective: '500px' }}
              >
                Hrushikesh
              </span>
            </DistortedText>
            <DistortedText as="p" intensity={25}>
              <span 
                ref={subheadingRef}
                className="text-2xl lg:text-3xl text-primary font-semibold block"
                style={{ perspective: '500px' }}
              >
                Solving Puzzles in Code.
              </span>
            </DistortedText>
            <p className="animate-text text-lg text-muted-foreground leading-relaxed max-w-lg">
              Just like this animation, I take complex, fragmented problems and assemble them into seamless, pixel-perfect solutions.
            </p>
            <div className="animate-text pt-4">
              <Button
                size="lg"
                className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-8 py-6 text-lg font-medium transition-all duration-300 hover:scale-105"
              >
                Read My Story
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutFractured;
