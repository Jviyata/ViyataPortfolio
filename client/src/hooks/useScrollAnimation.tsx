import { useEffect } from 'react';

export function useScrollAnimation() {
  useEffect(() => {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    function checkFade() {
      fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add('appear');
        }
      });
    }
    
    window.addEventListener('scroll', checkFade);
    // Initial check on page load
    checkFade();
    
    return () => {
      window.removeEventListener('scroll', checkFade);
    };
  }, []);
}

export default useScrollAnimation;
