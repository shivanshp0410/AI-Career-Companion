import React, { useState, useEffect } from 'react';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-md border-b shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
          <div className="bg-primary text-primary-foreground p-2 rounded-xl">
            <Compass size={24} />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">AI Career Companion</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <button onClick={() => scrollTo('about')} className="hover:text-primary transition-colors">About</button>
          <button onClick={() => scrollTo('career-paths')} className="hover:text-primary transition-colors">Career Paths</button>
          <button onClick={() => scrollTo('skills')} className="hover:text-primary transition-colors">Skills Roadmap</button>
          <button onClick={() => scrollTo('faq')} className="hover:text-primary transition-colors">FAQ</button>
        </div>

        <div className="flex items-center gap-4">
          <Button onClick={() => scrollTo('career-paths')} className="rounded-full px-6 shadow-md hover:shadow-lg transition-shadow">
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
}
