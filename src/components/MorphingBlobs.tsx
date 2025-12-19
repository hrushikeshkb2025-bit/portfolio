import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface BlobConfig {
  id: string;
  paths: string[];
  gradient: {
    start: string;
    end: string;
  };
  position: { x: string; y: string };
  size: number;
  duration: number;
  delay: number;
}

const blobs: BlobConfig[] = [
  {
    id: 'blob1',
    paths: [
      'M420,300Q380,400,300,420Q220,440,160,380Q100,320,120,240Q140,160,220,120Q300,80,380,140Q460,200,420,300Z',
      'M440,320Q400,440,280,440Q160,440,100,340Q40,240,120,140Q200,40,320,80Q440,120,460,220Q480,320,440,320Z',
      'M400,280Q360,360,280,400Q200,440,140,380Q80,320,100,220Q120,120,220,100Q320,80,400,160Q480,240,400,280Z',
      'M420,300Q380,400,300,420Q220,440,160,380Q100,320,120,240Q140,160,220,120Q300,80,380,140Q460,200,420,300Z',
    ],
    gradient: { start: '#10B981', end: '#059669' },
    position: { x: '-10%', y: '10%' },
    size: 500,
    duration: 12,
    delay: 0,
  },
  {
    id: 'blob2',
    paths: [
      'M380,280Q320,360,240,380Q160,400,120,320Q80,240,140,160Q200,80,300,100Q400,120,420,200Q440,280,380,280Z',
      'M400,300Q360,400,260,420Q160,440,100,360Q40,280,100,180Q160,80,280,80Q400,80,440,180Q480,280,400,300Z',
      'M360,260Q300,340,200,360Q100,380,80,280Q60,180,140,120Q220,60,320,100Q420,140,400,220Q380,300,360,260Z',
      'M380,280Q320,360,240,380Q160,400,120,320Q80,240,140,160Q200,80,300,100Q400,120,420,200Q440,280,380,280Z',
    ],
    gradient: { start: '#8B5CF6', end: '#7C3AED' },
    position: { x: '60%', y: '20%' },
    size: 450,
    duration: 15,
    delay: 2,
  },
  {
    id: 'blob3',
    paths: [
      'M360,280Q300,360,200,360Q100,360,80,260Q60,160,160,100Q260,40,340,100Q420,160,400,240Q380,320,360,280Z',
      'M380,300Q340,400,240,400Q140,400,80,300Q20,200,100,120Q180,40,280,60Q380,80,420,180Q460,280,380,300Z',
      'M340,260Q280,340,180,340Q80,340,60,240Q40,140,140,80Q240,20,320,80Q400,140,380,220Q360,300,340,260Z',
      'M360,280Q300,360,200,360Q100,360,80,260Q60,160,160,100Q260,40,340,100Q420,160,400,240Q380,320,360,280Z',
    ],
    gradient: { start: '#F59E0B', end: '#D97706' },
    position: { x: '70%', y: '60%' },
    size: 400,
    duration: 18,
    delay: 4,
  },
  {
    id: 'blob4',
    paths: [
      'M340,260Q280,320,200,340Q120,360,80,280Q40,200,100,120Q160,40,260,60Q360,80,380,160Q400,240,340,260Z',
      'M360,280Q320,380,220,380Q120,380,60,280Q0,180,80,100Q160,20,260,40Q360,60,400,160Q440,260,360,280Z',
      'M320,240Q260,300,180,320Q100,340,60,260Q20,180,80,100Q140,20,240,40Q340,60,360,140Q380,220,320,240Z',
      'M340,260Q280,320,200,340Q120,360,80,280Q40,200,100,120Q160,40,260,60Q360,80,380,160Q400,240,340,260Z',
    ],
    gradient: { start: '#EC4899', end: '#DB2777' },
    position: { x: '20%', y: '70%' },
    size: 350,
    duration: 14,
    delay: 1,
  },
];

const MorphingBlobs = () => {
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const paths = pathRefs.current.filter(Boolean) as SVGPathElement[];
    if (paths.length === 0) return;

    const animations: gsap.core.Tween[] = [];

    blobs.forEach((blob, index) => {
      const path = paths[index];
      if (!path) return;

      // Create morphing animation through all path variations
      const tl = gsap.timeline({
        repeat: -1,
        delay: blob.delay,
      });

      blob.paths.forEach((pathData, pathIndex) => {
        if (pathIndex === 0) return; // Skip first as it's the initial state
        
        tl.to(path, {
          attr: { d: pathData },
          duration: blob.duration / blob.paths.length,
          ease: 'sine.inOut',
        });
      });

      // Also add floating animation
      gsap.to(path.parentElement, {
        y: gsap.utils.random(-20, 20),
        x: gsap.utils.random(-10, 10),
        rotation: gsap.utils.random(-5, 5),
        duration: gsap.utils.random(4, 8),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: blob.delay,
      });

      // Subtle scale pulsing
      gsap.to(path.parentElement, {
        scale: gsap.utils.random(0.95, 1.05),
        duration: gsap.utils.random(3, 6),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: blob.delay + 1,
      });
    });

    return () => {
      animations.forEach((anim) => anim.kill());
      gsap.killTweensOf(paths);
      paths.forEach((path) => {
        if (path.parentElement) {
          gsap.killTweensOf(path.parentElement);
        }
      });
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {blobs.map((blob) => (
            <linearGradient
              key={`gradient-${blob.id}`}
              id={`gradient-${blob.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor={blob.gradient.start} stopOpacity="0.4" />
              <stop offset="100%" stopColor={blob.gradient.end} stopOpacity="0.2" />
            </linearGradient>
          ))}
          
          {/* Blur filter for soft edges */}
          <filter id="blob-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
          </filter>
        </defs>

        {blobs.map((blob, index) => (
          <g
            key={blob.id}
            style={{
              transform: `translate(${blob.position.x}, ${blob.position.y})`,
              transformOrigin: 'center',
            }}
          >
            <path
              ref={(el) => { pathRefs.current[index] = el; }}
              d={blob.paths[0]}
              fill={`url(#gradient-${blob.id})`}
              filter="url(#blob-blur)"
              style={{
                transformOrigin: 'center',
                transform: `scale(${blob.size / 500})`,
              }}
            />
          </g>
        ))}
      </svg>

      {/* Additional ambient glow layer */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 30% 20%, rgba(16, 185, 129, 0.15) 0%, transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(139, 92, 246, 0.1) 0%, transparent 40%), radial-gradient(ellipse at 50% 80%, rgba(245, 158, 11, 0.08) 0%, transparent 35%)',
        }}
      />
    </div>
  );
};

export default MorphingBlobs;
