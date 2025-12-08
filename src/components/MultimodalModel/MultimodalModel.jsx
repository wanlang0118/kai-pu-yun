/**
 * MultimodalModel 组件 - 多模态大模型能力展示
 * 
 * 功能说明：
 * 1. 展示开悟多模态大模型的核心能力
 * 2. 使用 3D 旋转动画效果展示能力卡片
 * 3. 支持鼠标悬停暂停/恢复动画交互
 * 4. 包含中心球体、轨道动画、能力卡片等视觉元素
 * 
 * @param {Array} abilities - 能力数据数组，每项包含 title 和 items 数组
 */

// ============ 导入依赖 ============
// React Hooks: useEffect 用于副作用处理，useRef 用于获取 DOM 引用
import { useEffect, useRef } from 'react';
import useScrollAnimation from '../../hooks/useScrollAnimation';
// 组件样式文件
import './MultimodalModel.css';

/**
 * 多模态大模型展示组件
 * @param {Object} props - 组件属性
 * @param {Array} props.abilities - 能力列表数据
 * @returns {JSX.Element} 多模态大模型展示组件
 */
const MultimodalModel = ({ abilities }) => {
  // ============ Refs 定义 ============
  // 用于获取能力卡片容器的 DOM 引用，以便操作子元素动画
  const brotherRef = useRef(null);
  
  // 滚动动画 hooks
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: containerRef, isVisible: containerVisible } = useScrollAnimation({ threshold: 0.15 });

  // ============ 副作用处理 ============
  useEffect(() => {
    /**
     * 设置每个能力球的动画延迟
     * 通过不同的延迟值让多个球体错开运动，形成环绕效果
     * 动画延迟公式：第 i 个球的延迟 = [(-5)-4*i]s, [-4*i]s, [-4*i]s
     * 对应三个动画：旋转、位移、缩放
     */
    const balls = brotherRef.current?.querySelectorAll('.ball');
    if (balls) {
      balls.forEach((ball, i) => {
        // 设置 CSS animation-delay 属性，控制三个动画的起始时间
        ball.style.animationDelay = `${(-5) - 4 * i}s, ${-4 * i}s, ${-4 * i}s`;
      });
    }
  }, []); // 空依赖数组，仅在组件挂载时执行一次

  // ============ 事件处理函数 ============
  /**
   * 鼠标进入事件处理 - 暂停所有能力球的动画
   * 添加 'active' 类名触发 CSS 中的 animation-play-state: paused
   */
  const handleMouseEnter = () => {
    const balls = brotherRef.current?.querySelectorAll('.ball');
    balls?.forEach(ball => ball.classList.add('active'));
  };

  /**
   * 鼠标离开事件处理 - 恢复所有能力球的动画
   * 移除 'active' 类名恢复动画播放
   */
  const handleMouseLeave = () => {
    const balls = brotherRef.current?.querySelectorAll('.ball');
    balls?.forEach(ball => ball.classList.remove('active'));
  };

  // ============ 组件渲染 ============
  return (
    <div className="section section12">
      {/* ============ 页面标题区域 ============ */}
      <div 
        ref={titleRef}
        className={`title scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h3>多模态大模型</h3>
      </div>

      {/* ============ 3D 场景主容器 ============ */}
      <div 
        ref={containerRef}
        className={`kwcontainer scroll-fade-scale ${containerVisible ? 'visible' : ''}`}
      >
        
        {/* 中心球体图片 - 展示大模型核心视觉 */}
        <div className="yq">
          <img src="/images/index/iicon_1.png" alt="开悟大模型" />
        </div>

        {/* 内容背景区域 - 包含轨道和能力卡片 */}
        <div className="conbg">
          
          {/* 外层轨道 - 装饰性旋转轨道动画 */}
          <div className="zp1">
            <div className="hx-box pa">
              <ul className="pr">
                <li className="hx-k1 pa0"><span></span></li>
              </ul>
            </div>
          </div>

          {/* ============ 能力卡片区域 ============ */}
          {/* 动态渲染多个能力球，每个球包含标题和详细列表 */}
          <div className="borther" ref={brotherRef}>
            {abilities.map((ability, index) => (
              <div 
                key={index} 
                className={`ball balls${index + 1}`}  // 每个球有独立的定位类名
                onMouseEnter={handleMouseEnter}        // 鼠标悬停暂停动画
                onMouseLeave={handleMouseLeave}        // 鼠标离开恢复动画
              >
                {/* 能力标题 */}
                <div className="ball_1">{ability.title}</div>
                {/* 清除浮动 */}
                <div className="clear"></div>
                {/* 能力详情列表 */}
                <div className="ball_2">
                  <ul>
                    {ability.items.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
                {/* 装饰性元素 */}
                <div className="ball_3"></div>
              </div>
            ))}
          </div>

          {/* ============ 中心标签区域 ============ */}
          {/* 显示"开悟大模型能力集"文字和四个方向指示器 */}
          {/* m-hide: 移动端隐藏 */}
          <div className="kaiws m-hide">
            <div className="kaiwsc">
              <div className="kaiwsj">大模型能力集</div>
              {/* 四个方向的装饰性指示器 */}
              <div className="kaiws_dw kaiws_1"></div>
              <div className="kaiws_dw kaiws_2"></div>
              <div className="kaiws_dw kaiws_3"></div>
              <div className="kaiws_dw kaiws_4"></div>
            </div>
          </div>

          {/* 内层轨道 - 装饰性旋转轨道动画 */}
          <div className="zp2">
            <div className="hx-box pa">
              <ul className="pr">
                <li className="hx-k1 pa0"><span></span></li>
              </ul>
            </div>
          </div>
        </div>

        {/* 底座图片 - 3D 场景的底部装饰 */}
        <div className="dizuo">
          <img src="/images/index/iicon_8.png" alt="底座" />
        </div>
      </div>
    </div>
  );
};

export default MultimodalModel;
