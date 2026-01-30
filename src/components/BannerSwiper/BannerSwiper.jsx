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
    <div className="banner-swiper-container">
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
      style={{ width: '100%', height: '100%', minHeight: '60vh' }}
    >
      {/* ============ 遍历渲染轮播幻灯片 ============ */}
      {/* ============ 遍历渲染轮播幻灯片 ============ */}
      {banners.map((banner) => {
        // 判断是否为视频文件
        const isVideo = /\.(mp4|webm|ogg)$/i.test(banner.image);
        
        return (
        <SwiperSlide key={banner.id}>
          {/* 幻灯片容器 */}
          <div 
          className="banner-slide" 
          style={{ 
            backgroundImage: `url(${isVideo ? (banner.poster || banner.image) : banner.image})` 
          }}
          >
            
            {/* 视频背景 */}
            {isVideo && (
              <video
                className="banner-video"
                src={banner.image}
                
                // ============ 核心修改开始 ============
                poster={banner.poster} // 关键：这里绑定封面图
                preload="metadata"     // 建议：只预加载元数据，或者 'auto'
                // ============ 核心修改结束 ============

                autoPlay
                muted
                loop
                playsInline
                
                // 样式补丁：确保视频覆盖模式正确，防止封面图和视频比例不一致导致的跳动
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
            )}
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


              </div>
            </div>
          </div>
        </SwiperSlide>
        );
      })}
    </Swiper>
    </div>
  );
};

export default BannerSwiper;
