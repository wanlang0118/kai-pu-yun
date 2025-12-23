import './Advantages.css';
import useScrollAnimation from '../../hooks/useScrollAnimation';

// 特色卡片数据
const features = [
  {
    id: 1,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    title: '经验丰富',
    description: '已为华为、OPPO、烽火通信、卓尔信科等20余家科技企业提供技术服务',
  },
  {
    id: 2,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: '团队实力',
    description: '核心技术团队37人，来自北京大学、武汉大学、湖北工业大学等知名大学。硕博学历34人（占比90%）',
  },
  {
    id: 3,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="4"/>
        <path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>
      </svg>
    ),
    title: '战略聚焦',
    description: '已为湖北中烟工业有限公司、湖南经研电力设计有限公司等10余家行业龙头企业提供数智化技术服务，致力于为企业提供数智化转型解决方案',
  },
];

// 统计数据
const stats = [
  { id: 1, value: '90', suffix: '%', label: '硕博学历占比' },
  { id: 2, value: '30', suffix: '+', label: '行业龙头合作' },
  { id: 3, value: '70', suffix: '+', label: '成功案例' },
  { id: 4, value: '100', suffix: '', label: '客户满意度' },
];

const Advantages = () => {
  // 滚动动画 hooks
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="advantages-section">
      <div className="advantages-container">
        {/* 标题区域 */}
        <div 
          ref={headerRef}
          className={`advantages-header scroll-fade-in ${headerVisible ? 'visible' : ''}`}
        >
          <span className="header-tag">关于我们</span>
          <h2 className="header-title">武汉爱敲科技有限公司</h2>
          <p className="header-desc">
             公司孵化于湖北省重点实验室（绿色智能算力网络湖北省重点实验室），在制造工业数智化技术与应用湖北省工程研究中心指导下成立
          </p>
        </div>

        {/* 特色卡片 */}
        <div 
          ref={featuresRef}
          className={`features-grid scroll-fade-in-children ${featuresVisible ? 'visible' : ''}`}
        >
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-icon">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* 统计数据 */}
        <div 
          ref={statsRef}
          className={`stats-grid scroll-fade-in-children ${statsVisible ? 'visible' : ''}`}
        >
          {stats.map((stat) => (
            <div key={stat.id} className="stat-item">
              <div className="stat-value">
                {stat.value}
                <span className="stat-suffix">{stat.suffix}</span>
              </div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Advantages;
