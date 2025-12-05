import { useState } from 'react';
import './Footer.css';

// SVG图标组件
const icons = {
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  ),
  MapPin: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  Building: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/>
      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/>
      <path d="M10 6h4"/>
      <path d="M10 10h4"/>
      <path d="M10 14h4"/>
      <path d="M10 18h4"/>
    </svg>
  ),
  Link: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  ),
  Service: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  ),
  Contact: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/>
      <rect width="18" height="18" x="3" y="4" rx="2"/>
      <circle cx="12" cy="10" r="2"/>
      <line x1="8" x2="8" y1="2" y2="4"/>
      <line x1="16" x2="16" y1="2" y2="4"/>
    </svg>
  ),
  Weibo: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M10.098 20c-4.612 0-9.098-2.017-9.098-5.609 0-1.886 1.266-4.063 3.408-6.074 2.86-2.685 6.189-3.9 7.449-2.71.558.528.639 1.422.309 2.487-.146.48.476.226.476.226 2.265-.895 4.227-.815 4.916.478.363.68.279 1.553-.15 2.512-.176.383-.087.48.195.412.934-.226 1.632-.156 1.974.328.494.71.113 2.09-1.194 3.543-1.743 1.935-5.083 4.407-8.285 4.407zm-.988-10.787c-3.036.256-5.349 2.417-5.17 4.827.18 2.41 2.788 4.166 5.824 3.91 3.035-.256 5.348-2.417 5.169-4.827-.18-2.41-2.788-4.166-5.823-3.91z"/>
    </svg>
  ),
  Linkedin: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  ),
  Douyin: () => (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </svg>
  ),
};

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('提交的表单数据:', formData);
    alert('感谢您的留言，我们会尽快与您联系！');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  // 页脚链接数据
  const footerLinks = {
    quickLinks: {
      title: '快速链接',
      icon: 'Link',
      links: ['关于我们', '新闻动态', '成功案例', '联系我们', '隐私政策'],
    },
    services: {
      title: '服务项目',
      icon: 'Service',
      links: ['智能体开发', '数字化转型咨询', '数据分析平台'],
    },
  };

  const getIcon = (iconName) => {
    const IconComponent = icons[iconName];
    return IconComponent ? <IconComponent /> : null;
  };

  return (
    <footer className="footer">
      {/* 联系我们表单区域 */}
      <div className="contact-form-section">
        <div className="contact-form-container">
          {/* 左侧：标题和描述 */}
          <div className="form-left">
            <h3>让我们开始对话</h3>
            <p className="form-desc">
              填写以下表单，我们的团队将在24小时内与您联系，为您提供专业的咨询和解决方案。
            </p>
          </div>
          
          {/* 右侧：表单 */}
          <div className="form-right">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>姓名</label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="您的姓名" 
                    required 
                  />
                </div>
                <div className="form-group">
                  <label>电话</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="您的联系电话" 
                    required 
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>邮箱</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="您的电子邮箱" 
                />
              </div>
              
              <div className="form-group">
                <label>留言</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="请输入您的需求或问题"
                  rows="3"
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                提交信息
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* 页脚信息区 */}
      <div className="footer-main">
        <div className="footer-container">
          {/* 公司简介 */}
          <div className="footer-column company-info">
            <div className="company-logo">
              <div className="logo-icon">{getIcon('Building')}</div>
              <span>武汉爱敲科技有限公司</span>
            </div>
            <p className="company-desc">
              孵化于湖北省重点实验室，在制造工业数字化技术与应用湖北省工程研究中心指导下成立，已与湖北省大数据与人工智能产业学院达成深度战略合作关系。
            </p>
            <div className="social-links">
              <a href="#" className="social-icon">{getIcon('Phone')}</a>
              <a href="#" className="social-icon">{getIcon('Weibo')}</a>
              <a href="#" className="social-icon">{getIcon('Linkedin')}</a>
              <a href="#" className="social-icon">{getIcon('Douyin')}</a>
            </div>
          </div>

          {/* 快速链接 */}
          <div className="footer-column">
            <div className="column-title">
              <span className="title-icon">{getIcon('Link')}</span>
              <h4>快速链接</h4>
            </div>
            <ul className="footer-links">
              {footerLinks.quickLinks.links.map((link, index) => (
                <li key={index}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* 服务项目 */}
          <div className="footer-column">
            <div className="column-title">
              <span className="title-icon">{getIcon('Service')}</span>
              <h4>服务项目</h4>
            </div>
            <ul className="footer-links">
              {footerLinks.services.links.map((link, index) => (
                <li key={index}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>

          {/* 联系我们 */}
          <div className="footer-column">
            <div className="column-title">
              <span className="title-icon">{getIcon('Contact')}</span>
              <h4>联系我们</h4>
            </div>
            <ul className="contact-info">
              <li>
                <span className="contact-icon">{getIcon('MapPin')}</span>
                <span>湖北省武汉市洪山区湖北工业大学</span>
              </li>
              <li>
                <span className="contact-icon">{getIcon('Phone')}</span>
                <span>400-123-4567</span>
              </li>
              <li>
                <span className="contact-icon">{getIcon('Mail')}</span>
                <span>contact@aoyou.tech</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 底部版权 */}
      <div className="footer-copyright">
        © 2023 武汉爱敲科技有限公司 保留所有权利
      </div>
    </footer>
  );
};

export default Footer;
