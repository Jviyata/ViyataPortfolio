import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import AboutSection from '@/components/AboutSection';
import Footer from '@/components/Footer';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function About() {
  // Initialize scroll animations
  useScrollAnimation();
  
  // Add Remix icons
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://cdn.jsdelivr.net/npm/remixicon@3.5.0/fonts/remixicon.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
    
    return () => {
      document.head.removeChild(link);
    };
  }, []);
  
  return (
    <div className="min-h-screen">
      <Navbar />
      <AboutSection />
      <Footer />
    </div>
  );
}