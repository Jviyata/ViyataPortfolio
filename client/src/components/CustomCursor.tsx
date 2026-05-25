import { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default');
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 700 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement;
      
      if (target.matches('a, button, .cursor-pointer')) {
        setIsHovering(true);
        setCursorVariant('pointer');
        setCursorText('');
      } else if (target.matches('.project-card')) {
        setIsHovering(true);
        setCursorVariant('project');
        setCursorText('View');
      } else if (target.matches('input, textarea')) {
        setIsHovering(true);
        setCursorVariant('text');
        setCursorText('');
      }
    };

    const handleMouseLeave = () => {
      setIsHovering(false);
      setCursorVariant('default');
      setCursorText('');
    };

    window.addEventListener('mousemove', moveCursor);
    
    // Add event listeners to all interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .cursor-pointer, .project-card, input, textarea');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', handleMouseEnter);
      el.addEventListener('mouseleave', handleMouseLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', handleMouseEnter);
        el.removeEventListener('mouseleave', handleMouseLeave);
      });
    };
  }, [cursorX, cursorY]);

  const getStarSize = () => {
    switch (cursorVariant) {
      case 'pointer':
        return 48;
      case 'project':
        return 80;
      case 'text':
        return 2;
      default:
        return 32;
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 mix-blend-difference"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        animate={cursorVariant}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 400
        }}
      >
        <motion.svg
          width={getStarSize()}
          height={cursorVariant === 'text' ? 24 : getStarSize()}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
          animate={{
            rotate: cursorVariant !== 'text' ? [0, 360] : 0,
            scale: cursorVariant === 'project' ? [1, 1.1, 1] : 1
          }}
          transition={{
            rotate: { duration: 4, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          {cursorVariant !== 'text' ? (
            <path
              d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z"
              fill={
                cursorVariant === 'project' 
                  ? "rgba(239, 68, 68, 0.8)" 
                  : cursorVariant === 'pointer'
                  ? "rgba(255, 255, 255, 0.9)"
                  : "rgba(255, 255, 255, 0.6)"
              }
              stroke={
                cursorVariant === 'project' 
                  ? "rgba(239, 68, 68, 1)" 
                  : "rgba(255, 255, 255, 0.9)"
              }
              strokeWidth="1"
            />
          ) : (
            <line
              x1="12"
              y1="2"
              x2="12"
              y2="22"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="2"
            />
          )}
        </motion.svg>
      </motion.div>
      
      {cursorText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-50 text-white text-sm font-medium"
          style={{
            x: cursorXSpring,
            y: cursorYSpring,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
        >
          <div className="relative -translate-x-1/2 -translate-y-1/2 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
            {cursorText}
          </div>
        </motion.div>
      )}
      
      {/* Cursor trail effect */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-40"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
        transition={{ delay: 0.1 }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L14 8L20 10L14 12L12 18L10 12L4 10L10 8L12 2Z"
            fill="rgba(255, 255, 255, 0.3)"
            stroke="rgba(255, 255, 255, 0.4)"
            strokeWidth="1"
          />
        </svg>
      </motion.div>
    </>
  );
}