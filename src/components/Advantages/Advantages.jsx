import { useState } from 'react';
import './Advantages.css';

// SVG图标组件
const icons = {
  Tech: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
    </svg>
  ),
  Data: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <ellipse cx="12" cy="5" rx="9" ry="3"/>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    </svg>
  ),
  Model: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 1v6m0 6v10M4.22 4.22l4.24 4.24m7.08 7.08l4.24 4.24M1 12h6m6 0h10M4.22 19.78l4.24-4.24m7.08-7.08l4.24-4.24"/>
    </svg>
  ),
  Security: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="M9 12l2 2 4-4"/>
    </svg>
  ),
  Training: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="3" width="20" height="14" rx="2"/>
      <path d="M8 21h8M12 17v4"/>
      <path d="M7 8h2m2 0h6M7 12h10"/>
    </svg>
  ),
  Industry: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  ),
  Computing: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>
    </svg>
  ),
};

const Advantages = ({ advantages }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const getIcon = (iconName) => {
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <div className="advantages-section">
      <div className="advantages-container">
        {/* 左侧 - 视频封面区域 */}
        <div className="video-cover">
          <div className="video-bg" />
          <div className="video-content">
            {/* 左侧竖排文字 - 核心优势 */}
            <div className="vertical-text vertical-left">
              <span>核</span>
              <span>心</span>
              <span>优</span>
              <span>势</span>
            </div>
            
            {/* 右侧竖排文字 - 为客户创造价值 */}
            <div className="vertical-text vertical-right">
              <span>为</span>
              <span>客</span>
              <span>户</span>
              <span>创</span>
              <span>造</span>
              <span>价</span>
              <span>值</span>
            </div>
            
            {/* 播放按钮 */}
            <button className="play-button" onClick={() => setIsPlaying(true)}>
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* 右侧 - 优势列表 */}
        <div className="advantages-list">
          <div className="list-header">
            <h3>爱敲科技优势</h3>
            <div className="header-line" />
          </div>
          
          <ul className="list-items">
            {advantages.map((item, index) => (
              <li 
                key={item.id} 
                className={`advantage-item ${index % 2 === 1 ? 'offset' : ''}`}
              >
                <div className="item-icon">
                  {getIcon(item.icon)}
                </div>
                <span className="item-text">{item.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Advantages;
