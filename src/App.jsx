/**
 * App.jsx - 应用主组件
 * 
 * 这是整个应用的根组件，组织和渲染了整个网站的主要布局结构。
 * 使用全屏滚动组件(FullPageScroll)来实现页面分段滚动效果。
 */

// 导入页面布局组件
import Header from './components/Header/Header';  // 网站头部导航
import Footer from './components/Footer/Footer';  // 网站底部信息

// 导入内容组件
import BannerSwiper from './components/BannerSwiper/BannerSwiper';  // 轮播图组件
import NewsSection from './components/NewsSection/NewsSection';  // 新闻资讯模块
import MultimodalModel from './components/MultimodalModel/MultimodalModel';  // 多模态大模型展示
import SmartComputing from './components/SmartComputing/SmartComputing';  // 智算产品展示
import ProductsServices from './components/ProductsServices/ProductsServices';  // 产品与服务展示
import AIIndustry from './components/AIIndustry/AIIndustry';  // AI+行业展示
import Advantages from './components/Advantages/Advantages';  // 核心优势展示

// 导入功能组件
import FullPageScroll from './components/FullPageScroll/FullPageScroll';  // 全屏滚动容器

// 导入配置数据
import { 
  banners,  // 轮播图数据
  newsData,  // 新闻数据
  multimodalAbilities,  // 多模态能力数据
  smartComputingProducts,  // 智算产品数据
  productsServices,  // 产品服务数据
  aiIndustryData,  // AI+行业数据
  advantagesData  // 核心优势数据
} from './config/homeData';

// 导入样式文件
import './App.css';

/**
 * App 组件 - 应用主入口
 * 
 * @returns {JSX.Element} 返回完整的应用结构
 * 
 * 页面结构说明：
 * 1. Header: 固定在顶部的导航栏
 * 2. FullPageScroll: 全屏滚动容器，包含多个分段内容
 *    - Section 1: 首屏轮播图和新闻资讯
 *    - Section 2: 多模态大模型能力展示
 *    - Section 3: 智算产品介绍
 *    - Section 4: 产品与服务列表
 *    - Section 5: AI+行业展示
 *    - Section 6: 核心优势展示
 *    - Section 7: 页脚信息
 */
function App() {
  return (
    <div className="app">
      {/* 页面头部导航 */}
      <Header />
      
      {/* 全屏滚动容器，启用导航指示器 */}
      <FullPageScroll showNavigation={true}>
        {/* Section 1: 首屏 - 轮播图 + 新闻资讯 */}
        <div className="section-banner">
          <BannerSwiper banners={banners} />  {/* 传入轮播图数据 */}
          <NewsSection newsData={newsData} />  {/* 传入新闻数据 */}
        </div>

        {/* Section 2: 多模态大模型能力展示 */}
        <MultimodalModel abilities={multimodalAbilities} />

        {/* Section 3: 智算产品介绍 */}
        <SmartComputing products={smartComputingProducts} />

        {/* Section 4: 产品与服务列表 */}
        <ProductsServices products={productsServices} />

        {/* Section 5: AI+行业展示 */}
        <AIIndustry industries={aiIndustryData} />

        {/* Section 6: 核心优势展示 */}
        <Advantages advantages={advantagesData} />

        {/* Section 7: 页脚信息 */}
        <Footer />
      </FullPageScroll>
    </div>
  );
}

// 导出 App 组件作为默认导出
export default App;
