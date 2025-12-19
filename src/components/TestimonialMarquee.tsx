import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import MagneticText from './MagneticText';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

const testimonials: Testimonial[] = [
  {
    quote: "Hrushikesh transformed our MVP into a scalable product.",
    name: "Alex",
    role: "CEO",
  },
  {
    quote: "The AI integration exceeded all our expectations.",
    name: "Sarah",
    role: "CTO",
  },
  {
    quote: "Best developer we have ever worked with. Period.",
    name: "Michael",
    role: "Founder",
  },
  {
    quote: "Our e-commerce revenue doubled after the redesign.",
    name: "Emma",
    role: "Marketing Director",
  },
  {
    quote: "The 3D experiences blew our users away.",
    name: "David",
    role: "Product Manager",
  },
];

const TestimonialMarquee = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Create the infinite scroll animation
      tweenRef.current = gsap.to(containerRef.current, {
        xPercent: -50, // Move by half (since we duplicate the content)
        ease: 'none',
        duration: 20,
        repeat: -1,
      });

      // Scroll velocity sensitivity
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          if (!tweenRef.current) return;
          
          // Get scroll velocity (clamped between 1 and 3)
          const velocity = Math.abs(self.getVelocity());
          const targetTimeScale = gsap.utils.clamp(1, 3, 1 + velocity / 1000);
          
          // Smoothly animate to the new timeScale
          gsap.to(tweenRef.current, {
            timeScale: targetTimeScale,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: true,
          });
        },
      });

      // Return to normal speed when not scrolling
      let scrollTimeout: ReturnType<typeof setTimeout>;
      const handleScroll = () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          if (tweenRef.current) {
            gsap.to(tweenRef.current, {
              timeScale: 1,
              duration: 0.8,
              ease: 'power2.out',
            });
          }
        }, 150);
      };

      window.addEventListener('scroll', handleScroll);
      
      return () => {
        window.removeEventListener('scroll', handleScroll);
        clearTimeout(scrollTimeout);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden"
    >
      {/* Gradient transition from light to dark */}
      <div 
        className="h-32 w-full"
        style={{ 
          background: 'linear-gradient(to bottom, #F9FAFB, #111111)' 
        }}
      />
      
      {/* Main content */}
      <div 
        className="pt-16 pb-32"
        style={{ backgroundColor: '#111111' }}
      >
        {/* Section Header */}
        <div className="px-8 md:px-16 lg:px-24 mb-16">
        <h2 className="text-lg md:text-xl font-medium text-white/60 tracking-wide uppercase mb-4">
          Testimonials
        </h2>
        <MagneticText 
          as="h3"
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white"
          strength={25}
          radius={80}
        >
          What Clients Say
        </MagneticText>
      </div>

      {/* Marquee Container */}
      <div
        ref={containerRef}
        className="flex gap-8 pl-8"
        style={{ width: 'max-content' }}
        data-lag="0.15"
      >
        {duplicatedTestimonials.map((testimonial, index) => (
          <div
            key={`${testimonial.name}-${index}`}
            className="flex-shrink-0 min-w-[400px] max-w-[450px] p-8 rounded-2xl border border-white/10"
            style={{
              background: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(10px)',
            }}
          >
            {/* Quote */}
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed mb-8">
              "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              {/* Avatar Placeholder */}
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-violet-500 flex items-center justify-center text-white font-bold">
                {testimonial.name[0]}
              </div>
              <div>
                <p className="text-white font-semibold">{testimonial.name}</p>
                <p className="text-white/60 text-sm">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default TestimonialMarquee;
