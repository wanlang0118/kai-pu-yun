import { useState } from 'react';
import './ProductsServices.css';

const ProductsServices = ({ products }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="products-services">
      <div className="title">
        <h3>解决方案</h3>
      </div>
      <div className="container">
        {/* Tab导航 */}
        <div className="tab-nav">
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
        <div className="tab-content">
          {products.map((product, index) => (
            <div 
              key={index} 
              className={`tab-panel ${activeIndex === index ? 'active' : ''}`}
            >
              <div className="panel-inner">
                <div className="panel-text">
                  <h4>{product.title}</h4>
                  <p className="panel-desc">{product.description}</p>
                  <a href={product.link} className="panel-btn">
                    了解更多 <span className="arrow">→</span>
                  </a>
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
