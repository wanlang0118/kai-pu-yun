import './NewsSection.css';

const NewsSection = ({ newsData }) => {
  const { featured, normal } = newsData;

  return (
    <div className="news-section">
      <div className="news-container">
        {/* 左侧特色新闻卡片 */}
        <div className="news-featured">
          <a href={featured.link} target="_blank" rel="noopener noreferrer" className="featured-card">
            <div className="featured-image">
              <img src={featured.image} alt={featured.title} />
            </div>
            <div className="featured-info">
              <div className="company-name">{featured.companyName}</div>
              <div className="company-badge">{featured.badge}</div>
            </div>
          </a>
          <div className="featured-content">
            <h4>
              <a href={featured.link} target="_blank" rel="noopener noreferrer">
                {featured.title}
              </a>
            </h4>
            <p>{featured.description}</p>
          </div>
        </div>

        {/* 右侧新闻列表 */}
        <div className="news-list">
          {normal.map((news, index) => (
            <div className="news-item" key={index}>
              <div className="news-date">
                <span className="day">{news.day}</span>
                <span className="month">{news.month}</span>
              </div>
              <div className="news-content">
                <h4>
                  <a href={news.link} target="_blank" rel="noopener noreferrer">
                    {news.title}
                  </a>
                </h4>
                <p>{news.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsSection;
