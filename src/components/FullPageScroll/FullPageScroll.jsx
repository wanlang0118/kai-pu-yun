import { useState, useEffect, useRef } from 'react';
import './FullPageScroll.css';

const FullPageScroll = ({ children, showNavigation = true }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const sectionsRef = useRef([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth <= 1024 || window.innerHeight <= 500;
      setIsMobile(mobile);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleWheel = (e) => {
      if (isScrolling) return;
      
      e.preventDefault();
      const sections = sectionsRef.current.filter(Boolean);
      
      if (e.deltaY > 0 && currentSection < sections.length - 1) {
        setIsScrolling(true);
        setCurrentSection(currentSection + 1);
        setTimeout(() => setIsScrolling(false), 1000);
      } else if (e.deltaY < 0 && currentSection > 0) {
        setIsScrolling(true);
        setCurrentSection(currentSection - 1);
        setTimeout(() => setIsScrolling(false), 1000);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => window.removeEventListener('wheel', handleWheel);
  }, [currentSection, isScrolling, isMobile]);

  useEffect(() => {
    if (isMobile) return;
    
    const section = sectionsRef.current[currentSection];
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentSection, isMobile]);

  const sections = Array.isArray(children) ? children : [children];
  const sectionCount = sections.length;

  return (
    <div className={`fullpage-container ${isMobile ? 'mobile' : ''}`}>
      {sections.map((child, index) => (
        <section 
          key={index}
          className="fp-section" 
          ref={(el) => (sectionsRef.current[index] = el)}
        >
          {child}
        </section>
      ))}
      
      {/* 滚动指示器 */}
      {showNavigation && !isMobile && sectionCount > 1 && (
        <div className="fp-navigation">
          {Array.from({ length: sectionCount }).map((_, index) => (
            <div
              key={index}
              className={`fp-dot ${currentSection === index ? 'active' : ''}`}
              onClick={() => setCurrentSection(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FullPageScroll;
