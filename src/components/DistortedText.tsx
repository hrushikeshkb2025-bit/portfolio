import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';

interface DistortedTextProps {
  children: ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  intensity?: number;
}

const DistortedText = ({ 
  children, 
  className = '', 
  as: Component = 'span',
  intensity = 30 
}: DistortedTextProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const filterId = useRef(`distort-${Math.random().toString(36).substr(2, 9)}`);
  const turbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const turbulence = turbulenceRef.current;
    if (!container || !turbulence) return;

    // Initial state - no distortion
    gsap.set(turbulence, { attr: { baseFrequency: '0 0' } });

    const handleMouseEnter = () => {
      // Kill any existing animation
      if (animationRef.current) animationRef.current.kill();

      // Animate turbulence for distortion effect
      const obj = { freq: 0 };
      animationRef.current = gsap.to(obj, {
        freq: 0.02,
        duration: 0.3,
        ease: 'power2.out',
        onUpdate: () => {
          turbulence.setAttribute('baseFrequency', `${obj.freq} ${obj.freq * 0.5}`);
        },
      });

      // Also animate scale for wave effect
      gsap.to(turbulence, {
        attr: { scale: intensity },
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      if (animationRef.current) animationRef.current.kill();

      const currentFreq = parseFloat(turbulence.getAttribute('baseFrequency')?.split(' ')[0] || '0');
      const obj = { freq: currentFreq };

      animationRef.current = gsap.to(obj, {
        freq: 0,
        duration: 0.4,
        ease: 'power2.inOut',
        onUpdate: () => {
          turbulence.setAttribute('baseFrequency', `${obj.freq} ${obj.freq * 0.5}`);
        },
      });

      gsap.to(turbulence, {
        attr: { scale: 0 },
        duration: 0.4,
        ease: 'power2.inOut',
      });
    };

    container.addEventListener('mouseenter', handleMouseEnter);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mouseenter', handleMouseEnter);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (animationRef.current) animationRef.current.kill();
    };
  }, [intensity]);

  return (
    <>
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <filter id={filterId.current}>
            <feTurbulence
              ref={turbulenceRef}
              type="fractalNoise"
              baseFrequency="0 0"
              numOctaves="2"
              result="noise"
              seed="1"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <Component
        ref={containerRef as any}
        className={`cursor-pointer transition-all duration-300 ${className}`}
        style={{ filter: `url(#${filterId.current})` }}
      >
        {children}
      </Component>
    </>
  );
};

export default DistortedText;
