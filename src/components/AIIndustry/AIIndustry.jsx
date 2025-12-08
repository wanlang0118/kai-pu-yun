import { useState } from 'react';
import './AIIndustry.css';
import useScrollAnimation from '../../hooks/useScrollAnimation';

// SVG图标组件
const icons = {
  Monitor: () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  ),
  Zap: () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  Video: () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Shield: () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  BookOpen: () => (
    <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  ),
};

const AIIndustry = ({ industries }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  
  // 滚动动画 hooks
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.15 });

  // 获取图标组件
  const getIcon = (iconName) => {
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <div className="ai-industry">
      {/* 标题 */}
      <div 
        ref={titleRef}
        className={`ai-industry-title scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h3>AI+行业</h3>
      </div>

      {/* 卡片容器 - 无缝拼接 */}
      <div className="ai-industry-container">
        {/* 卡片列表 - 无间距 */}
        <div 
          ref={cardsRef}
          className={`cards-wrapper scroll-fade-in-children ${cardsVisible ? 'visible' : ''}`}
        >
          {industries.map((item, index) => (
            <div
              key={item.id}
              className={`industry-card ${activeIndex === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {/* 背景图片层 */}
              <div 
                className="card-bg-image"
                style={{ backgroundImage: `url(${item.bgImage})` }}
              />
              
              {/* 黑色半透明遮罩层 - 用于未激活状态 */}
              <div className="card-overlay" />
              
              {/* 蓝色背景层 - 用于激活状态 */}
              <div className="card-blue-bg" />

              {/* 卡片内容 */}
              <div className="card-content">
                <div className="card-icon-box">
                  <span className="card-icon">
                    {getIcon(item.icon)}
                  </span>
                  <h4 className="card-title">{item.title}</h4>
                </div>
                
                {/* 描述文字 - 激活时显示 */}
                <p className="card-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AIIndustry;
