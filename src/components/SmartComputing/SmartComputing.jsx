import './SmartComputing.css';

const SmartComputing = ({ products }) => {
  return (
    <div className="smart-computing">
      <div className="title">
        <h3>智算</h3>
      </div>
      <div className="container">
        <div className="zs-grid">
          {products.map((product, index) => (
            <div key={index} className="zs-card">
              <a href={product.link}>
                <div className="zs-card-content">
                  <h4 className="zs-til">{product.title}</h4>
                  <p className="zs-desc">{product.description}</p>
                  <div className="zs-img">
                    <img src={product.image} alt={product.title} />
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SmartComputing;
