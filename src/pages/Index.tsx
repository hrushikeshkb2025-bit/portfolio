import { useState, useEffect } from 'react'; // 1. Import useState
import FloatingNav from '@/components/FloatingNav';
import HeroSection from '@/components/HeroSection';
import HorizontalScrollGallery from '@/components/HorizontalScrollGallery';
import AboutFractured from '@/components/AboutFractured';
import MagneticDotGrid from '@/components/MagneticDotGrid';
import MorphingBlobs from '@/components/MorphingBlobs';
import FilmGrain from '@/components/FilmGrain';
import ContactFooter from '@/components/ContactFooter';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '@/components/Preloader/Preloader'; 

const Index = () => {
  // 3. Create state to track loading status
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* GLOBAL ELEMENTS (Visible during loading and after) */}
      <CustomCursor />
      
      {/* Optional: Keep Grain visible during preloader for texture */}
      <FilmGrain opacity={0.06} blendMode="overlay" />

      {/* 4. CONDITIONAL RENDERING */}
      {isLoading ? (
        // SHOW PRELOADER
        <Preloader onComplete={() => setIsLoading(false)} />
      ) : (
        // SHOW MAIN SITE (Once loading is false)
        <>
          <MorphingBlobs />
          <FloatingNav />
          
          <SmoothScrollProvider>
            <main className="min-h-screen bg-hero-bg relative">
              <MagneticDotGrid />
              <div className="relative z-10">
                <HeroSection />
                <HorizontalScrollGallery />
                <AboutFractured />
               
              </div>
            </main>
            <ContactFooter />
          </SmoothScrollProvider>
        </>
      )}
    </>
  );
};

export default Index;