/**
 * BannerSwiper 组件 - 首页轮播图
 * 
 * 功能说明：
 * 1. 展示首页顶部的全屏轮播横幅广告
 * 2. 支持自动播放、循环滚动、分页指示器
 * 3. 每个轮播项包含背景图、标题、副标题、描述和跳转按钮
 * 
 * @param {Array} banners - 轮播数据数组，每项包含 id, image, title, subtitle, description, link, buttonText
 */

// ============ 导入依赖 ============
// Swiper 核心组件：Swiper 容器和 SwiperSlide 幻灯片
import { Swiper, SwiperSlide } from 'swiper/react';
// Swiper 功能模块：Pagination 分页器、Autoplay 自动播放
import { Pagination, Autoplay } from 'swiper/modules';
// Swiper 基础样式
import 'swiper/css';
// Swiper 分页器样式
import 'swiper/css/pagination';
// 组件自定义样式
import './BannerSwiper.css';

/**
 * BannerSwiper 轮播图组件
 * @param {Object} props - 组件属性
 * @param {Array} props.banners - 轮播图数据数组
 * @returns {JSX.Element} 轮播图组件
 */
const BannerSwiper = ({ banners }) => {
  return (
    <Swiper
      // ============ Swiper 配置项 ============
      modules={[Pagination, Autoplay]}  // 启用的功能模块
      spaceBetween={0}                   // 幻灯片之间的间距（像素）
      slidesPerView={1}                  // 同时显示的幻灯片数量
      pagination={{ 
        clickable: true,                 // 分页器可点击切换
        // 自定义分页器渲染（横条样式）
        renderBullet: (index, className) => {
          return `<span class="${className}"></span>`;
        }
      }}
      autoplay={{ 
        delay: 5000,                     // 自动播放间隔时间（毫秒）
        disableOnInteraction: false      // 用户交互后继续自动播放
      }}
      loop={true}                        // 开启循环模式
      className="banner-swiper"          // 容器类名
    >
      {/* ============ 遍历渲染轮播幻灯片 ============ */}
      {banners.map((banner) => (
        <SwiperSlide key={banner.id}>
          {/* 幻灯片容器 - 背景图通过内联样式设置 */}
          <div 
            className="banner-slide" 
            style={{ backgroundImage: `url(${banner.image})` }}
          >
            {/* 内容区域 - 包含文字和按钮 */}
            <div className="banner-content">
              <div className="banner-text-wrapper">
                {/* 标题区域 */}
                <h2 className="banner-title">
                  {banner.title}
                  {/* 副标题（可选） */}
                  {banner.subtitle && (
                    <>
                      <br />
                      <span className="banner-subtitle">{banner.subtitle}</span>
                    </>
                  )}
                </h2>

                {/* 描述标签列表（可选） */}
                {banner.description.length > 0 && (
                  <div className="banner-desc">
                    {banner.description.map((desc, index) => (
                      <span key={index}>{desc}</span>
                    ))}
                  </div>
                )}

                {/* 行动按钮 - 外部链接在新窗口打开 */}
                <a 
                  href={banner.link} 
                  target={banner.link.startsWith('http') ? '_blank' : '_self'} 
                  className="banner-btn" 
                  rel="noopener noreferrer"
                >
                  {banner.buttonText || '了解更多'}
                  <span className="btn-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default BannerSwiper;
