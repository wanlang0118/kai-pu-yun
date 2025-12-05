// 图片懒加载工具
export const lazyLoadImage = (imageElement) => {
  if (!imageElement) return;
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          const src = img.dataset.src;
          
          if (src) {
            img.src = src;
            img.removeAttribute('data-src');
            observer.unobserve(img);
          }
        }
      });
    },
    {
      rootMargin: '50px',
      threshold: 0.01,
    }
  );
  
  observer.observe(imageElement);
};

// 批量懒加载图片
export const lazyLoadImages = (selector = '[data-src]') => {
  const images = document.querySelectorAll(selector);
  images.forEach((img) => lazyLoadImage(img));
};

// 预加载关键图片
export const preloadImages = (imageUrls) => {
  return Promise.all(
    imageUrls.map((url) => {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(url);
        img.onerror = () => reject(url);
        img.src = url;
      });
    })
  );
};
