import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface FilmGrainProps {
  opacity?: number;
  blendMode?: 'overlay' | 'soft-light' | 'multiply' | 'screen';
}

const FilmGrain = ({ opacity = 0.08, blendMode = 'overlay' }: FilmGrainProps) => {
  const grainRef = useRef<SVGFETurbulenceElement>(null);

  useEffect(() => {
    const grain = grainRef.current;
    if (!grain) return;

    // Animate the seed value to create moving grain
    let seed = 0;
    const animate = () => {
      seed = (seed + 1) % 100;
      grain.setAttribute('seed', String(seed));
    };

    // Use GSAP ticker for smooth animation
    gsap.ticker.add(animate);

    return () => {
      gsap.ticker.remove(animate);
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-[9998]"
      style={{ 
        mixBlendMode: blendMode,
        opacity,
      }}
    >
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <filter id="film-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              ref={grainRef}
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              seed="0"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="saturate"
              values="0"
              in="noise"
              result="mono"
            />
            <feComponentTransfer in="mono" result="grain">
              <feFuncR type="linear" slope="1.5" intercept="-0.25" />
              <feFuncG type="linear" slope="1.5" intercept="-0.25" />
              <feFuncB type="linear" slope="1.5" intercept="-0.25" />
              <feFuncA type="linear" slope="1" intercept="0" />
            </feComponentTransfer>
          </filter>
        </defs>
        <rect 
          width="100%" 
          height="100%" 
          filter="url(#film-grain)"
          opacity="1"
        />
      </svg>

      {/* Additional vignette effect */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0,0,0,0.15) 100%)',
        }}
      />
    </div>
  );
};

export default FilmGrain;
