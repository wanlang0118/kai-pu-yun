import { useRef } from 'react';
import './FullPageScroll.css';

const FullPageScroll = ({ children, showNavigation = true }) => {
  const sectionsRef = useRef([]);

  const sections = Array.isArray(children) ? children : [children];
  const sectionCount = sections.length;

  // 点击导航点时平滑滚动到对应区域
  const scrollToSection = (index) => {
    const section = sectionsRef.current[index];
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fullpage-container">
      {sections.map((child, index) => (
        <section 
          key={index}
          className="fp-section" 
          ref={(el) => (sectionsRef.current[index] = el)}
        >
          {child}
        </section>
      ))}
      
      {/* 滚动指示器 - 点击可跳转 */}
      {showNavigation && sectionCount > 1 && (
        <div className="fp-navigation">
          {Array.from({ length: sectionCount }).map((_, index) => (
            <div
              key={index}
              className="fp-dot"
              onClick={() => scrollToSection(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FullPageScroll;
