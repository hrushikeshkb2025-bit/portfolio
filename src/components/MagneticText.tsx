import { useRef, useEffect, ReactNode } from 'react';
import { gsap } from 'gsap';

interface MagneticTextProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  strength?: number;
  radius?: number;
}

const MagneticText = ({ 
  children, 
  className = '', 
  as: Component = 'span',
  strength = 30,
  radius = 100,
}: MagneticTextProps) => {
  const containerRef = useRef<HTMLElement>(null);
  const charsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const quickTosRef = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc }[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    const chars = charsRef.current.filter(Boolean) as HTMLSpanElement[];
    if (!container || chars.length === 0) return;

    // Create quickTo functions for each character
    quickTosRef.current = chars.map((char) => ({
      x: gsap.quickTo(char, 'x', { duration: 0.4, ease: 'power3.out' }),
      y: gsap.quickTo(char, 'y', { duration: 0.4, ease: 'power3.out' }),
    }));

    const handleMouseMove = (e: MouseEvent) => {
      const containerRect = container.getBoundingClientRect();
      
      chars.forEach((char, index) => {
        const charRect = char.getBoundingClientRect();
        const charCenterX = charRect.left + charRect.width / 2;
        const charCenterY = charRect.top + charRect.height / 2;
        
        const distX = e.clientX - charCenterX;
        const distY = e.clientY - charCenterY;
        const distance = Math.sqrt(distX * distX + distY * distY);
        
        if (distance < radius) {
          // Calculate magnetic pull based on distance
          const pull = (1 - distance / radius) * strength;
          const angle = Math.atan2(distY, distX);
          
          // Move character toward cursor
          quickTosRef.current[index].x(Math.cos(angle) * pull);
          quickTosRef.current[index].y(Math.sin(angle) * pull);
        } else {
          // Return to original position
          quickTosRef.current[index].x(0);
          quickTosRef.current[index].y(0);
        }
      });
    };

    const handleMouseLeave = () => {
      // Reset all characters to original position
      chars.forEach((_, index) => {
        if (quickTosRef.current[index]) {
          quickTosRef.current[index].x(0);
          quickTosRef.current[index].y(0);
        }
      });
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength, radius]);

  // Split text into characters
  const characters = children.split('');

  return (
    <Component
      ref={containerRef as any}
      className={`inline-block cursor-default ${className}`}
    >
      {characters.map((char, index) => (
        <span
          key={index}
          ref={(el) => { charsRef.current[index] = el; }}
          className="inline-block will-change-transform"
          style={{ 
            whiteSpace: char === ' ' ? 'pre' : 'normal',
          }}
        >
          {char}
        </span>
      ))}
    </Component>
  );
};

export default MagneticText;
