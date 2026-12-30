import { useEffect, useRef, useState } from 'react';

import Header from '@/components/Header.js';
import Footer from '@/components/Footer.js';
import Button from '@/components/Button';

import Hero from '@/sections/Hero.js';
import About from '@/sections/About.js';

const SkipToContent = () => (
  <Button
    href="#main"
    className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-200 focus:py-4"
  >
    Skip to content
  </Button>
);

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });

    observer.observe(sentinelRef.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex min-h-svh flex-col">
      <div ref={sentinelRef} aria-hidden="true" />
      <SkipToContent />

      <Header isScrolled={isScrolled} />

      <main className="flex-1" id="main" tabIndex={-1}>
        <Hero secondSectionId="about" />
        <About />
      </main>

      <Footer />
    </div>
  );
};

export default App;
