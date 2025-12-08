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
    title: '核心底蕴',
    description: '孵化于湖北省重点实验室，在制造工业数字化技术与应用湖北省工程研究中心指导下成立，已与湖北省大数据与人工智能产业学院达成深度战略合作关系。',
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
    description: '顶尖团队：团队75%为硕博学历人才，融合高校科研力量与一线大厂资深工程师。丰厚经验：深度赋能烽火通信、卓尔信科等30余家行业龙头，项目案例多。',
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
    description: '专注于智能体定制开发，致力于成为企业数字化转型的首选合作伙伴。',
  },
];

// 统计数据
const stats = [
  { id: 1, value: '75', suffix: '', label: '硕博学历占比' },
  { id: 2, value: '30', suffix: '+', label: '行业龙头合作' },
  { id: 3, value: '50', suffix: '+', label: '成功案例' },
  { id: 4, value: '99', suffix: '', label: '客户满意度' },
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
          <h2 className="header-title">公司核心优势</h2>
          <p className="header-desc">
            孵化于湖北省重点实验室，在制造工业数字化技术与应用湖北省工程研究中心指导下成立，已与湖北省大数据与人工智能产业学院达成深度战略合作关系。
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
