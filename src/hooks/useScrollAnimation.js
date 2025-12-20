/**
 * useScrollAnimation - 滚动动画自定义 Hook
 * 
 * 功能：检测元素是否进入可视区域，触发从下往上的淡入动画
 * 使用 Intersection Observer API 实现高性能滚动检测
 */

import { useEffect, useRef, useState } from 'react';

/**
 * @param {Object} options - 配置选项
 * @param {number} options.threshold - 元素可见比例阈值 (0-1)，默认 0.1
 * @param {string} options.rootMargin - 根元素边距，默认 '0px'
 * @param {boolean} options.triggerOnce - 是否只触发一次，默认 false（每次滚动都触发）
 * @returns {Object} { ref, isVisible } - ref 绑定到目标元素，isVisible 表示是否可见
 */
const useScrollAnimation = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = false,  // 改为 false，每次滚动都触发
  } = options;

  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // 如果只触发一次，进入可视区后停止观察
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
};

export default useScrollAnimation;
