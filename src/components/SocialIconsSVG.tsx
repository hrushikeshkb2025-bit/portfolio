import { useEffect, useRef } from 'react';
import  gsap  from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

interface SocialIconsSVGProps {
  containerRef: React.RefObject<HTMLDivElement>;
}

// Simple line-art social icons designed for DrawSVG stroke animation
const socialIcons = [
  {
    label: 'GitHub',
    href: '#',
    viewBox: '0 0 24 24',
    // Simplified GitHub icon as strokes
    paths: [
      'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z',
    ],
  },
  {
    label: 'LinkedIn',
    href: '#',
    viewBox: '0 0 24 24',
    paths: [
      'M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14z',
      'M8 11v5',
      'M8 8v.01',
      'M12 16v-5',
      'M16 16v-3a2 2 0 00-4 0',
    ],
  },
  {
    label: 'Twitter',
    href: '#',
    viewBox: '0 0 24 24',
    paths: [
      'M4 4l11.733 16h4.267l-11.733-16z',
      'M4 20l6.768-6.768',
      'M20 4l-6.768 6.768',
    ],
  },
  {
    label: 'Instagram',
    href: '#',
    viewBox: '0 0 24 24',
    paths: [
      'M4 8a4 4 0 014-4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8z',
      'M12 9a3 3 0 100 6 3 3 0 000-6z',
      'M17 6.5v.01',
    ],
  },
];

const SocialIconsSVG = ({ containerRef }: SocialIconsSVGProps) => {
  const iconsRef = useRef<(SVGSVGElement | null)[]>([]);
  const pathsRef = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const paths = pathsRef.current.filter(Boolean) as SVGPathElement[];
    if (paths.length === 0) return;

    const ctx = gsap.context(() => {

      // DrawSVG animation on scroll
      gsap.to(paths, {
        drawSVG: '100%',
        duration: 1.2,
        stagger: 0.08,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 95%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [containerRef]);

  // Magnetic hover effect
  useEffect(() => {
    const icons = iconsRef.current.filter(Boolean) as SVGSVGElement[];
    
    const quickTos = icons.map((icon) => ({
      x: gsap.quickTo(icon, 'x', { duration: 0.3, ease: 'power3.out' }),
      y: gsap.quickTo(icon, 'y', { duration: 0.3, ease: 'power3.out' }),
    }));

    const handleMouseMove = (e: MouseEvent) => {
      icons.forEach((icon, index) => {
        const rect = icon.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const distX = e.clientX - centerX;
        const distY = e.clientY - centerY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        const maxDistance = 80;

        if (distance < maxDistance) {
          const strength = (1 - distance / maxDistance) * 15;
          quickTos[index].x(distX * strength / maxDistance);
          quickTos[index].y(distY * strength / maxDistance);
        } else {
          quickTos[index].x(0);
          quickTos[index].y(0);
        }
      });
    };

    const handleMouseLeave = () => {
      icons.forEach((_, index) => {
        quickTos[index].x(0);
        quickTos[index].y(0);
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
      container.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
        container.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, [containerRef]);

  let pathIndex = 0;

  return (
    <>
      {socialIcons.map((icon, index) => (
        <a
          key={icon.label}
          href={icon.href}
          aria-label={icon.label}
          className="group inline-block"
        >
          <svg
            ref={(el) => { iconsRef.current[index] = el; }}
            viewBox={icon.viewBox}
            className="w-6 h-6 text-white group-hover:text-emerald-400 transition-colors duration-300"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {icon.paths.map((d, i) => {
              const currentPathIndex = pathIndex++;
              return (
                <path
                  key={i}
                  ref={(el) => { pathsRef.current[currentPathIndex] = el; }}
                  d={d}
                />
              );
            })}
          </svg>
        </a>
      ))}
    </>
  );
};

export default SocialIconsSVG;
