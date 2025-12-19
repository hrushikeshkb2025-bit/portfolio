import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ArrowRight, ExternalLink, Lock } from 'lucide-react'; // Added Lock icon for coming soon
import { Button } from '@/components/ui/button';
import DistortedText from './DistortedText';
import MagneticText from './MagneticText';
import productivityxImg from '@/assets/productivityx.png';
import dropnoteIMG from '@/assets/dropnote.png'
import shopifyImg from '@/assets/shopify.png';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  image: string;
  description: string;
  color: string;
  link?: string; // 1. Added optional link property
}

const projects: Project[] = [
  {
    id: 'productivityx',
    title: 'ProductivityX',
    subtitle: 'Real-time Team Workspace',
    tags: ['React', 'Node.js', 'Socket.io'],
    image: productivityxImg,
    description: 'A collaborative workspace enabling teams to work together in real-time with instant messaging, task management, and analytics.',
    color: '#10B981',
     
  },
  {
    id: 'aitools',
    title: 'DropNote',
    subtitle: 'Anonymous Daily Note Sharing Web App',
    tags: ['React','TypeScript','TailwindCSS'],
    image: dropnoteIMG,
    description: 'DropNote is a minimalist social web application that allows users to share one anonymous note per day and receive one note back from another user.',
    color: '#8B5CF6',
    link:'https://dropnote-alpha.vercel.app/'
  },
  {
    id: 'shopify',
    title: 'Modern Shopify Store',
    subtitle: 'Mobile-First Commerce',
    tags: ['Shopify', 'Tailwind'],
    image: shopifyImg,
    description: 'A beautifully crafted e-commerce experience optimized for mobile users with seamless checkout and product discovery.',
    color: '#F59E0B',
     // Has a link -> Shows "Live Demo"
  },
];

const HorizontalScrollGallery = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  // Horizontal scroll animation
  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    if (!section || !container) return;

    const ctx = gsap.context(() => {
      const scrollWidth = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      if (headingRef.current) {
        const headingSplit = new SplitText(headingRef.current, {
          type: 'chars',
          charsClass: 'split-char',
        });

        gsap.fromTo(
          headingSplit.chars,
          { opacity: 0, y: 100, rotationX: -90, transformOrigin: '50% 50% -50' },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.8,
            stagger: 0.025,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // 3D Perspective card tilt effect
  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>, index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      transformPerspective: 1000,
      duration: 0.3,
      ease: 'power2.out',
    });

    const shine = card.querySelector('.card-shine') as HTMLElement;
    if (shine) {
      gsap.to(shine, {
        x: (x - centerX) * 0.3,
        y: (y - centerY) * 0.3,
        opacity: 0.15,
        duration: 0.3,
      });
    }
  };

  const handleCardMouseLeave = (index: number) => {
    const card = cardsRef.current[index];
    if (!card) return;

    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.5,
      ease: 'elastic.out(1, 0.5)',
    });

    const shine = card.querySelector('.card-shine') as HTMLElement;
    if (shine) {
      gsap.to(shine, {
        x: 0,
        y: 0,
        opacity: 0,
        duration: 0.3,
      });
    }
  };

  return (
    <section 
      id="work" 
      ref={sectionRef} 
      className="relative bg-transparent overflow-hidden"
    >
      <div className="absolute top-12 left-0 right-0 z-10 px-6 md:px-12 lg:px-20">
        <DistortedText as="h2" intensity={40}>
          <span
            ref={headingRef}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight block"
            style={{ perspective: '800px' }}
          >
            Selected Works
          </span>
        </DistortedText>
      </div>

      <div 
        ref={containerRef}
        className="flex items-center gap-8 md:gap-16 px-6 md:px-12 lg:px-20 pt-32 pb-16 min-h-screen"
        style={{ width: 'max-content' }}
      >
        <div className="w-[20vw] flex-shrink-0" />

        {projects.map((project, index) => (
          <div
            key={project.id}
            ref={(el) => (cardsRef.current[index] = el)}
            onMouseMove={(e) => handleCardMouseMove(e, index)}
            onMouseLeave={() => handleCardMouseLeave(index)}
            className="relative flex-shrink-0 w-[70vw] md:w-[50vw] lg:w-[40vw] rounded-3xl overflow-hidden cursor-pointer"
            style={{ 
              transformStyle: 'preserve-3d',
              perspective: '1000px',
            }}
          >
            <div 
              className="card-shine absolute inset-0 pointer-events-none z-20 opacity-0"
              style={{
                background: 'radial-gradient(circle at center, rgba(255,255,255,0.8) 0%, transparent 50%)',
                width: '200%',
                height: '200%',
                left: '-50%',
                top: '-50%',
              }}
            />

            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover scale-110 transition-transform duration-700 hover:scale-125"
              />
              
              <div 
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(180deg, transparent 40%, ${project.color}90 100%)`,
                }}
              />

              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <MagneticText 
                  as="h3" 
                  className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2"
                  strength={20}
                  radius={60}
                >
                  {project.title}
                </MagneticText>

                <p className="text-white/80 text-lg mb-4">{project.subtitle}</p>

                <p className="text-white/70 text-sm mb-6 max-w-md opacity-0 translate-y-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                  {project.description}
                </p>

                <div className="flex gap-3">
                  {/* 3. Conditional Button Rendering */}
                  {project.link ? (
                    <Button
                      size="sm"
                      className="bg-white text-foreground hover:bg-white/90 rounded-full px-4 transition-all"
                      onClick={() => window.open(project.link, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      disabled
                      className="bg-white/50 text-white/80 cursor-not-allowed rounded-full px-4 transition-all hover:bg-white/50"
                    >
                      <Lock className="mr-2 h-4 w-4" />
                      Coming Soon
                    </Button>
                  )}

                  <Button
                    size="sm"
                    variant="outline"
                    className="bg-transparent border-white text-white hover:bg-white/20 rounded-full px-4 transition-all"
                  >
                    Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div 
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500"
              style={{
                boxShadow: `0 0 60px ${project.color}40, inset 0 0 60px ${project.color}20`,
              }}
            />
          </div>
        ))}

        <div className="w-[10vw] flex-shrink-0" />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
        <span className="text-muted-foreground text-sm">Scroll</span>
        <div className="w-8 h-[2px] bg-muted-foreground/30 rounded overflow-hidden">
          <div 
            className="h-full bg-emerald rounded scroll-progress"
            style={{ width: '0%' }}
          />
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HorizontalScrollGallery;