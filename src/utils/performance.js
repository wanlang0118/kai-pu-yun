// 性能优化工具函数

// 防抖函数
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// 节流函数
export const throttle = (func, limit = 200) => {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// 请求动画帧节流
export const rafThrottle = (func) => {
  let rafId = null;
  return function (...args) {
    if (rafId === null) {
      rafId = requestAnimationFrame(() => {
        func.apply(this, args);
        rafId = null;
      });
    }
  };
};

// 检测设备性能
export const getDevicePerformance = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const memoryInfo = performance.memory;
  
  return {
    effectiveType: connection?.effectiveType || 'unknown',
    deviceMemory: navigator.deviceMemory || 'unknown',
    hardwareConcurrency: navigator.hardwareConcurrency || 'unknown',
    usedMemory: memoryInfo ? Math.round(memoryInfo.usedJSHeapSize / 1048576) : 'unknown',
    totalMemory: memoryInfo ? Math.round(memoryInfo.totalJSHeapSize / 1048576) : 'unknown',
  };
};

// 性能监控
export const performanceMonitor = {
  marks: {},
  
  start(name) {
    this.marks[name] = performance.now();
  },
  
  end(name) {
    if (this.marks[name]) {
      const duration = performance.now() - this.marks[name];
      console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
      delete this.marks[name];
      return duration;
    }
  },
  
  measure(name, startMark, endMark) {
    performance.measure(name, startMark, endMark);
    const measures = performance.getEntriesByName(name);
    if (measures.length > 0) {
      console.log(`📊 ${name}: ${measures[0].duration.toFixed(2)}ms`);
    }
  },
};
