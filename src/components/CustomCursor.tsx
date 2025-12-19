import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

interface CursorState {
  isHovering: boolean;
  hoverType: 'default' | 'button' | 'link' | 'input' | 'image';
  color: string;
}

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>({
    isHovering: false,
    hoverType: 'default',
    color: '#10B981',
  });

  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    // Hide default cursor
    document.body.style.cursor = 'none';

    // QuickTo for smooth following
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.4, ease: 'power3.out' });
    const dotXTo = gsap.quickTo(cursorDot, 'x', { duration: 0.15, ease: 'power2.out' });
    const dotYTo = gsap.quickTo(cursorDot, 'y', { duration: 0.15, ease: 'power2.out' });

    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      dotXTo(e.clientX);
      dotYTo(e.clientY);
    };

    const handleMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Determine hover type and color
      if (target.closest('button') || target.closest('[role="button"]')) {
        setCursorState({ isHovering: true, hoverType: 'button', color: '#10B981' });
      } else if (target.closest('a')) {
        setCursorState({ isHovering: true, hoverType: 'link', color: '#8B5CF6' });
      } else if (target.closest('input') || target.closest('textarea')) {
        setCursorState({ isHovering: true, hoverType: 'input', color: '#F59E0B' });
      } else if (target.closest('.project-image') || target.closest('img')) {
        setCursorState({ isHovering: true, hoverType: 'image', color: '#EC4899' });
      }
    };

    const handleMouseLeave = () => {
      setCursorState({ isHovering: false, hoverType: 'default', color: '#10B981' });
    };

    // Add event listeners to interactive elements
    const interactiveElements = document.querySelectorAll('button, a, input, textarea, .project-image, [role="button"]');
    
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', handleMouseEnter as EventListener);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    window.addEventListener('mousemove', handleMouseMove);

    // Hide cursor when leaving window
    const handleMouseLeaveWindow = () => {
      gsap.to([cursor, cursorDot], { opacity: 0, duration: 0.2 });
    };

    const handleMouseEnterWindow = () => {
      gsap.to([cursor, cursorDot], { opacity: 1, duration: 0.2 });
    };

    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    return () => {
      document.body.style.cursor = 'auto';
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      interactiveElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleMouseEnter as EventListener);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, []);

  // Animate cursor morphing based on state
  useEffect(() => {
    const cursor = cursorRef.current;
    const cursorDot = cursorDotRef.current;
    if (!cursor || !cursorDot) return;

    if (cursorState.isHovering) {
      // Morph to larger, ring-like shape
      gsap.to(cursor, {
        width: cursorState.hoverType === 'image' ? 80 : 50,
        height: cursorState.hoverType === 'image' ? 80 : 50,
        borderColor: cursorState.color,
        backgroundColor: `${cursorState.color}15`,
        borderWidth: 2,
        duration: 0.3,
        ease: 'power3.out',
      });
      
      // Scale down or hide dot
      gsap.to(cursorDot, {
        scale: cursorState.hoverType === 'input' ? 1.5 : 0.5,
        backgroundColor: cursorState.color,
        duration: 0.3,
        ease: 'power3.out',
      });
    } else {
      // Return to default state
      gsap.to(cursor, {
        width: 32,
        height: 32,
        borderColor: '#10B981',
        backgroundColor: 'transparent',
        borderWidth: 1,
        duration: 0.3,
        ease: 'power3.out',
      });
      
      gsap.to(cursorDot, {
        scale: 1,
        backgroundColor: '#10B981',
        duration: 0.3,
        ease: 'power3.out',
      });
    }
  }, [cursorState]);

  // Click animation
  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const handleMouseDown = () => {
      gsap.to(cursor, {
        scale: 0.8,
        duration: 0.1,
        ease: 'power2.out',
      });
    };

    const handleMouseUp = () => {
      gsap.to(cursor, {
        scale: 1,
        duration: 0.2,
        ease: 'elastic.out(1, 0.5)',
      });
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      {/* Main cursor ring */}
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border border-emerald mix-blend-difference"
        style={{
          width: 32,
          height: 32,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform, width, height',
        }}
      />
      {/* Center dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full bg-emerald"
        style={{
          width: 6,
          height: 6,
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />
    </>
  );
};

export default CustomCursor;
