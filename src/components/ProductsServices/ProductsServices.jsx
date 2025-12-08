import { useState } from 'react';
import './ProductsServices.css';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const ProductsServices = ({ products }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  
  // 滚动动画 hooks
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: tabNavRef, isVisible: tabNavVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div className="products-services">
      <div 
        ref={titleRef}
        className={`title scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h3>产品服务</h3>
      </div>
      <div className="container">
        {/* Tab导航 */}
        <div 
          ref={tabNavRef}
          className={`tab-nav scroll-fade-in-children ${tabNavVisible ? 'visible' : ''}`}
        >
          {products.map((product, index) => (
            <a 
              key={index} 
              href={product.link}
              className={`tab-item ${activeIndex === index ? 'active' : ''}`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={(e) => e.preventDefault()}
            >
              <img src={product.icon} alt={product.name} className="tab-icon" />
              <span className="tab-txt">{product.name}</span>
            </a>
          ))}
        </div>

        {/* Tab内容 */}
        <div 
          ref={contentRef}
          className={`tab-content scroll-fade-in ${contentVisible ? 'visible' : ''}`}
        >
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`tab-panel ${activeIndex === index ? 'active' : ''}`}
            >
              <div className="panel-inner">
                <div className="panel-text">
                  <h4>{product.title}</h4>
                  <p className="panel-desc">{product.description}</p>

                </div>
                <div className="panel-img">
                  <img src={product.image} alt={product.title} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductsServices;
