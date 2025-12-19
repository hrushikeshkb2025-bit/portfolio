import { useEffect, useRef } from 'react';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { gsap } from 'gsap';

gsap.registerPlugin(ScrollSmoother);

interface Dot {
  x: number;
  y: number;
  originX: number;
  originY: number;
  color: { h: number; s: number; l: number };
}

const COLORS = [
  { h: 160, s: 84, l: 39 },  // Emerald
  { h: 262, s: 83, l: 58 },  // Violet
  { h: 38, s: 92, l: 50 },   // Amber
  { h: 199, s: 89, l: 48 },  // Cyan
  { h: 330, s: 81, l: 60 },  // Pink
];

const MagneticDotGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotsRef = useRef<Dot[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const spacing = 50;
    const dotRadius = 1.5;
    const influenceRadius = 150;
    const returnSpeed = 0.06;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const smoothContent = document.getElementById('smooth-content');
      const contentHeight = smoothContent?.scrollHeight || document.documentElement.scrollHeight;
      
      canvas.width = window.innerWidth * dpr;
      canvas.height = contentHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${contentHeight}px`;
      ctx.scale(dpr, dpr);

      // Recreate dots with colors
      dotsRef.current = [];
      const cols = Math.ceil(window.innerWidth / spacing) + 2;
      const rows = Math.ceil(contentHeight / spacing) + 2;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing;
          const y = j * spacing;
          // Assign color based on position for a gradient effect
          const colorIndex = Math.floor((i + j) % COLORS.length);
          dotsRef.current.push({
            x,
            y,
            originX: x,
            originY: y,
            color: COLORS[colorIndex],
          });
        }
      }
    };

    const animate = () => {
      if (!ctx || !canvas) return;

      const smoothContent = document.getElementById('smooth-content');
      const contentHeight = smoothContent?.scrollHeight || document.documentElement.scrollHeight;
      ctx.clearRect(0, 0, window.innerWidth, contentHeight);

      // Use ScrollSmoother's scroll position if available
      const smoother = ScrollSmoother.get();
      const scrollY = smoother ? smoother.scrollTop() : window.scrollY;
      const mouseY = mouseRef.current.y + scrollY;

      dotsRef.current.forEach((dot) => {
        const dx = mouseRef.current.x - dot.x;
        const dy = mouseY - dot.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < influenceRadius) {
          const force = (influenceRadius - distance) / influenceRadius;
          const angle = Math.atan2(dy, dx);
          const pushX = Math.cos(angle) * force * 30;
          const pushY = Math.sin(angle) * force * 30;

          dot.x -= pushX * 0.12;
          dot.y -= pushY * 0.12;
        }

        // Return to origin
        dot.x += (dot.originX - dot.x) * returnSpeed;
        dot.y += (dot.originY - dot.y) * returnSpeed;

        // Calculate displacement for intensity
        const distFromOrigin = Math.sqrt(
          Math.pow(dot.x - dot.originX, 2) + Math.pow(dot.y - dot.originY, 2)
        );
        const intensity = Math.min(distFromOrigin / 25, 1);

        // Draw dot with color
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dotRadius + intensity * 1.5, 0, Math.PI * 2);
        
        // Interpolate between base gray and the dot's assigned color based on intensity
        const { h, s, l } = dot.color;
        const baseAlpha = 0.25;
        const activeAlpha = 0.9;
        const alpha = baseAlpha + intensity * (activeAlpha - baseAlpha);
        
        // When inactive: gray, when active: colored
        const saturation = intensity * s;
        const lightness = 70 - intensity * (70 - l);
        
        ctx.fillStyle = `hsla(${h}, ${saturation}%, ${lightness}%, ${alpha})`;
        ctx.fill();
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: e.clientX,
        y: e.clientY,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    const handleResize = () => {
      resizeCanvas();
    };

    // Use ResizeObserver for document height changes
    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(document.body);

    resizeCanvas();
    animate();

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 pointer-events-none z-0"
    />
  );
};

export default MagneticDotGrid;
