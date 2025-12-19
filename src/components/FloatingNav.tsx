import { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const FloatingNav = () => {
  const navRef = useRef<HTMLElement>(null);
  const linksRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const glowDotRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [hasAppeared, setHasAppeared] = useState(false);

  // Smooth scroll handler
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Scroll hide/show logic with entrance animation
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Start hidden
    gsap.set(nav, { yPercent: -200, opacity: 0, scale: 0.9 });

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const scrollY = self.scroll();
        const heroHeight = window.innerHeight;

        // Hide nav when in hero section (top of page)
        if (scrollY < heroHeight * 0.8) {
          gsap.to(nav, {
            yPercent: -200,
            opacity: 0,
            scale: 0.9,
            duration: 0.4,
            ease: 'power3.out',
          });
          setHasAppeared(false);
        } else if (self.direction === 1) {
          // Scrolling down past hero - hide nav
          gsap.to(nav, {
            yPercent: -200,
            opacity: 0,
            scale: 0.9,
            duration: 0.4,
            ease: 'power3.out',
          });
        } else if (self.direction === -1) {
          // Scrolling up past hero - show nav with entrance animation
          if (!hasAppeared) {
            // First appearance - subtle bounce entrance
            gsap.to(nav, {
              yPercent: 0,
              opacity: 1,
              scale: 1,
              duration: 0.6,
              ease: 'back.out(1.4)',
            });
            setHasAppeared(true);
          } else {
            gsap.to(nav, {
              yPercent: 0,
              opacity: 1,
              scale: 1,
              duration: 0.4,
              ease: 'power3.out',
            });
          }
        }
      },
    });

    return () => trigger.kill();
  }, [hasAppeared]);

  // Glow dot animation
  useEffect(() => {
    const dot = glowDotRef.current;
    if (!dot) return;

    if (activeIndex !== null && linksRef.current[activeIndex]) {
      const link = linksRef.current[activeIndex];
      const linkRect = link!.getBoundingClientRect();
      const navRect = navRef.current!.getBoundingClientRect();

      gsap.to(dot, {
        left: linkRect.left - navRect.left + linkRect.width / 2,
        opacity: 1,
        scale: 1,
        duration: 0.3,
        ease: 'power3.out',
      });
    } else {
      gsap.to(dot, {
        opacity: 0,
        scale: 0.5,
        duration: 0.2,
        ease: 'power3.out',
      });
    }
  }, [activeIndex]);

  const handleMouseEnter = (index: number) => {
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    setActiveIndex(null);
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-full shadow-lg"
      style={{
        background: 'rgba(10, 10, 10, 0.6)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Glow Dot */}
      <div
        ref={glowDotRef}
        className="absolute -bottom-1 w-1.5 h-1.5 rounded-full opacity-0"
        style={{
          background: '#10B981',
          boxShadow: '0 0 10px 2px rgba(16, 185, 129, 0.6)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* Links */}
      <ul className="flex items-center gap-8">
        {navLinks.map((link, index) => (
          <li key={link.label}>
            <a
              ref={(el) => { linksRef.current[index] = el; }}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              onMouseEnter={() => handleMouseEnter(index)}
              onMouseLeave={handleMouseLeave}
              className="text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors duration-300 relative"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default FloatingNav;
