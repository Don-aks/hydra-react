import { useEffect, useRef, useState } from 'react';

import Header from '@/components/Header.js';
import Footer from '@/components/Footer.js';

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
    <div className="flex flex-col min-h-svh">
      <div ref={sentinelRef} aria-hidden="true" />
      <Header isScrolled={isScrolled} />
      <main className="flex-1"></main>
      <Footer />
    </div>
  );
};

export default App;
