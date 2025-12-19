import { useState, useRef, useEffect } from 'react';
import { Check } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import SocialIconsSVG from './SocialIconsSVG';
import DistortedText from './DistortedText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const ContactFooter = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', project: '' });
  const footerRef = useRef<HTMLElement>(null);
  const bgLayer1Ref = useRef<HTMLDivElement>(null);
  const bgLayer2Ref = useRef<HTMLDivElement>(null);
  const bgLayer3Ref = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const buttonTextRef = useRef<HTMLSpanElement>(null);
  const spinnerRef = useRef<HTMLSpanElement>(null);
  const checkmarkRef = useRef<HTMLSpanElement>(null);
  const socialsContainerRef = useRef<HTMLDivElement>(null);

  // Parallax background effect
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Layer 1 - slowest, furthest back
      gsap.fromTo(bgLayer1Ref.current,
        { yPercent: 0 },
        {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );

      // Layer 2 - medium speed
      gsap.fromTo(bgLayer2Ref.current,
        { yPercent: 0 },
        {
          yPercent: -35,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );

      // Layer 3 - fastest, closest
      gsap.fromTo(bgLayer3Ref.current,
        { yPercent: 0 },
        {
          yPercent: -50,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  // Scroll-triggered entrance animations with SplitText
  useEffect(() => {
    const ctx = gsap.context(() => {
      // SplitText cinematic animation for headline
      if (headlineRef.current) {
        const headlineSplit = new SplitText(headlineRef.current, {
          type: 'chars',
          charsClass: 'split-char',
        });

        gsap.fromTo(
          headlineSplit.chars,
          { opacity: 0, y: 120, rotationX: -90, transformOrigin: '50% 50% -60' },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.9,
            stagger: 0.02,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // SplitText for subhead
      if (subheadRef.current) {
        const subheadSplit = new SplitText(subheadRef.current, {
          type: 'words',
          wordsClass: 'split-word',
        });

        gsap.fromTo(
          subheadSplit.words,
          { opacity: 0, y: 40, rotationX: -45 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.6,
            stagger: 0.08,
            delay: 0.3,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Form inputs staggered animation
      if (formRef.current) {
        const formElements = formRef.current.querySelectorAll('input, textarea, button');
        gsap.fromTo(formElements,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }

      // Social icons animation
      gsap.fromTo(socialsContainerRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!buttonRef.current || !buttonTextRef.current || !spinnerRef.current || !checkmarkRef.current) return;
    if (isSubmitted) return;

    setIsSubmitted(true);

    const tl = gsap.timeline({
      onComplete: () => {
        // Reset after 2 seconds
        setTimeout(() => {
          gsap.to(checkmarkRef.current, {
            opacity: 0,
            scale: 0,
            duration: 0.2,
            ease: 'power2.in'
          });
          gsap.to(buttonRef.current, {
            width: 200,
            height: 56,
            borderRadius: '9999px',
            backgroundColor: '#ffffff',
            duration: 0.4,
            ease: 'power3.out',
            onComplete: () => {
              gsap.to(buttonTextRef.current, {
                opacity: 1,
                duration: 0.2,
                ease: 'power2.out'
              });
              setIsSubmitted(false);
              setFormData({ name: '', email: '', project: '' });
            }
          });
        }, 2000);
      }
    });
    
    // Step 1: Fade out text
    tl.to(buttonTextRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.out'
    })
    // Step 2: Morph button to circle
    .to(buttonRef.current, {
      width: 64,
      height: 64,
      padding: 0,
      borderRadius: '50%',
      backgroundColor: '#10B981',
      duration: 0.4,
      ease: 'power3.inOut',
      overwrite: true
    }, '-=0.1')
    // Step 3: Show spinner
    .to(spinnerRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.2,
      ease: 'power2.out'
    }, '-=0.2')
    // Step 4: Hold spinner visible (simulated loading)
    .to({}, { duration: 0.8 })
    // Step 5: Hide spinner
    .to(spinnerRef.current, {
      opacity: 0,
      scale: 0.5,
      duration: 0.2,
      ease: 'power2.in'
    })
    // Step 6: Reveal checkmark
    .to(checkmarkRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: 'back.out(1.7)'
    }, '-=0.1');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <footer 
      id="contact"
      ref={footerRef}
      className="sticky top-0 w-full min-h-screen flex flex-col overflow-hidden"
      style={{ background: '#0a0a0a' }}
    >
      {/* Parallax Background Layers */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Layer 1 - Large gradient orb */}
        <div 
          ref={bgLayer1Ref}
          className="absolute -top-1/4 -left-1/4 w-[150%] h-[150%]"
          style={{
            background: 'radial-gradient(ellipse at 30% 50%, rgba(16, 185, 129, 0.15) 0%, transparent 50%)',
          }}
        />
        {/* Layer 2 - Secondary glow */}
        <div 
          ref={bgLayer2Ref}
          className="absolute -top-1/2 -right-1/4 w-[120%] h-[150%]"
          style={{
            background: 'radial-gradient(ellipse at 70% 30%, rgba(139, 92, 246, 0.1) 0%, transparent 40%)',
          }}
        />
        {/* Layer 3 - Accent particles/glow */}
        <div 
          ref={bgLayer3Ref}
          className="absolute -bottom-1/4 left-1/4 w-[100%] h-[120%]"
          style={{
            background: 'radial-gradient(ellipse at 50% 80%, rgba(245, 158, 11, 0.08) 0%, transparent 35%)',
          }}
        />
      </div>
      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center overflow-auto">
        <div className="w-full max-w-4xl mx-auto px-6 md:px-16 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <DistortedText as="h2" intensity={40}>
              <span 
                ref={headlineRef}
                className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4 block"
                style={{ color: '#ffffff', perspective: '1000px' }}
                data-speed="1.1"
              >
                Let's Build Something.
              </span>
            </DistortedText>
            <DistortedText as="p" intensity={25}>
              <span 
                ref={subheadRef}
                className="text-xl md:text-2xl font-light block"
                style={{ color: 'rgba(255, 255, 255, 0.6)', perspective: '500px' }}
              >
                Have a project in mind?
              </span>
            </DistortedText>
          </div>

          {/* Form */}
          <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto" data-lag="0.1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-full text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors"
              />
            </div>
            <textarea
              name="project"
              placeholder="Tell me about your project..."
              value={formData.project}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-3xl text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-500/50 transition-colors resize-none"
            />
            
            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <button
                ref={buttonRef}
                type="submit"
                disabled={isSubmitted}
                className="relative bg-white text-black font-medium rounded-full overflow-hidden hover:bg-white/90 disabled:cursor-default flex items-center justify-center"
                style={{ 
                  width: 200, 
                  height: 56
                }}
              >
                <span 
                  ref={buttonTextRef}
                  className={isSubmitted ? 'opacity-0' : 'opacity-100'}
                >
                  Send Inquiry
                </span>
                {/* Loading Spinner */}
                <span 
                  ref={spinnerRef}
                  className="absolute inset-0 flex items-center justify-center opacity-0 scale-0"
                >
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                </span>
                {/* Checkmark */}
                <span 
                  ref={checkmarkRef}
                  className="absolute inset-0 flex items-center justify-center opacity-0 scale-0"
                >
                  <Check className="w-8 h-8 text-white" strokeWidth={3} />
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Copyright & Socials Bar */}
      <div 
        className="w-full py-6 px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-4 flex-shrink-0"
        style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}
      >
        {/* Copyright */}
        <p className="text-sm text-gray-400 text-center md:text-left">
          © {new Date().getFullYear()} Hrushikesh. All Rights Reserved.
        </p>

        {/* Social Icons with DrawSVG */}
        <div 
          ref={socialsContainerRef}
          className="flex items-center space-x-6"
        >
          <SocialIconsSVG containerRef={socialsContainerRef} />
        </div>
      </div>
    </footer>
  );
};

export default ContactFooter;
