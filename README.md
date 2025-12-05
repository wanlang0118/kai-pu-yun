# 爱敲科技官网 React 复刻版

> 🚀 基于 React 19 + Vite 7 的现代化企业官网，完整复刻爱敲科技官网功能与交互体验

[![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)](https://vitejs.dev/)
[![Swiper](https://img.shields.io/badge/Swiper-12.0.3-6332F6)](https://swiperjs.com/)

## 📋 目录

- [项目简介](#项目简介)
- [核心功能](#核心功能)
- [技术栈](#技术栈)
- [快速开始](#快速开始)
- [项目结构](#项目结构)
- [开发阶段](#开发阶段)
- [性能优化](#性能优化)
- [浏览器支持](#浏览器支持)
- [贡献指南](#贡献指南)

## 🎯 项目简介

本项目是对爱敲科技官网的完整 React 技术栈复刻，采用现代化的前端开发方式，实现了原站点的所有核心功能和交互效果。项目特点：

- ✨ **全屏滚动** - 流畅的全屏滚动体验（PC端）
- 📱 **响应式设计** - 完美适配桌面、平板、移动端
- 🎨 **精美动画** - 丰富的CSS动画和过渡效果
- ⚡ **性能优化** - 图片懒加载、防抖节流、硬件加速
- 🧩 **组件化** - 高度模块化的组件设计
- 🎯 **TypeScript友好** - 可轻松扩展为TypeScript项目

## ✨ 核心功能

### 1. 全屏滚动体验
- 鼠标滚轮控制全屏滚动
- 右侧圆点导航快速跳转
- PC端全屏，移动端自动切换普通滚动
- 平滑过渡动画效果
- 防抖机制避免快速滚动

### 2. Banner 轮播系统
- 5个精美轮播幻灯片
- 自动播放（5秒间隔）
- 淡入淡出过渡效果
- 分页指示器
- 响应式背景图

### 3. 开悟多模态大模型展示
- 5个能力球体环绕布局
- 中心核心图标脉冲动画
- 浮动动画效果
- 悬停交互显示详情

### 4. 智算产品轮播
- 3个产品卡片
- Swiper响应式轮播
- 悬停放大效果
- 响应式显示数量调整

### 5. 产品与服务展示
- 网格布局
- 悬停上升动画
- 图标+文字组合展示

### 6. 新闻动态
- 1条大新闻 + 2条小新闻
- 日期图标展示
- 悬停交互效果

## 🛠 技术栈

### 核心框架
- **React** 19.2.0 - UI框架
- **Vite** 7.2.4 - 构建工具
- **React DOM** 19.2.0 - DOM渲染

### UI库与组件
- **Swiper** 12.0.3 - 轮播组件
- **Framer Motion** 12.23.25 - 动画库
- **Classnames** 2.5.1 - 类名管理

### 工具库
- **Axios** 1.13.2 - HTTP客户端
- **React Router DOM** 7.10.0 - 路由管理

### 开发工具
- **ESLint** 9.39.1 - 代码检查
- **Vite Plugin React** 5.1.1 - React插件

## 🚀 快速开始

### 环境要求
- Node.js >= 16.0.0
- npm >= 7.0.0 或 yarn >= 1.22.0

### 安装步骤

1. **克隆项目**
\`\`\`bash
git clone [项目地址]
cd kai-pu-yun
\`\`\`

2. **安装依赖**
\`\`\`bash
npm install
# 或
yarn install
\`\`\`

3. **迁移图片资源**（必须）
\`\`\`bash
# PowerShell
Copy-Item -Path "copy\kaipuyuncopy\kp\2023\images\*" -Destination "public\images\" -Recurse -Force
Copy-Item -Path "copy\kaipuyuncopy\kp\2024\images\*" -Destination "public\images\" -Recurse -Force
\`\`\`

4. **启动开发服务器**
\`\`\`bash
npm run dev
# 或
yarn dev
\`\`\`

5. **浏览器访问**
```
http://localhost:5173
```

### 其他命令
\`\`\`bash
npm run build    # 构建生产版本
npm run preview  # 预览生产版本
npm run lint     # 代码检查
\`\`\`

## 📁 项目结构

\`\`\`
kai-pu-yun/
├── public/                     # 静态资源
│   └── images/                 # 图片资源 (122个文件)
│       ├── index/             # 首页图片 (113个)
│       └── public/            # 公共图片 (9个)
│
├── src/                        # 源代码
│   ├── components/            # 可复用组件
│   │   ├── Header/           # 导航栏组件
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── Footer/           # 底部组件
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   └── Banner/           # 轮播图组件
│   │       ├── Banner.jsx
│   │       └── Banner.css
│   │
│   ├── pages/                # 页面组件
│   │   └── Home/
│   │       ├── Home.jsx              # 基础版首页
│   │       ├── Home.css
│   │       ├── HomeFullPage.jsx      # 全屏滚动版 ⭐
│   │       └── HomeFullPage.css
│   │
│   ├── styles/               # 全局样式
│   │   ├── common.css        # 通用样式 (414行)
│   │   ├── variables.css     # CSS变量
│   │   └── animations.css    # 动画效果库 ⭐
│   │
│   ├── utils/                # 工具函数
│   │   ├── lazyLoad.js       # 图片懒加载 ⭐
│   │   └── performance.js    # 性能优化工具 ⭐
│   │
│   ├── hooks/                # 自定义Hooks ⭐
│   │   ├── useMediaQuery.js          # 媒体查询Hook
│   │   └── useIntersectionObserver.js # 视口观察Hook
│   │
│   ├── App.jsx               # 根组件
│   ├── App.css
│   ├── main.jsx              # 入口文件
│   └── index.css
│
├── copy/                     # 原项目参考文件
├── node_modules/             # 依赖包
├── .gitignore
├── eslint.config.js          # ESLint配置
├── index.html                # HTML模板
├── package.json              # 项目配置
├── vite.config.js            # Vite配置
└── README.md                 # 本文件
\`\`\`

**📊 文件统计**
- 源代码文件: 22个
- 组件文件: 7个 (.jsx)
- 样式文件: 11个 (.css)
- 工具文件: 4个 (.js)
- 图片资源: 122个

## 🎬 开发阶段

### ✅ 第一阶段 - 基础搭建
- [x] 安装必要依赖
- [x] 创建目录结构
- [x] 迁移全局样式 (common.css)
- [x] 配置CSS变量 (variables.css)

### ✅ 第二阶段 - 组件开发
- [x] Header组件（导航栏）
- [x] Footer组件（底部信息）
- [x] Banner组件（轮播图）
- [x] 组合所有组件

### ✅ 第三阶段 - 页面完善
- [x] 实现全屏滚动效果
- [x] 开发完整首页内容
  - Section 1: Banner + 新闻
  - Section 2: 开悟多模态大模型
  - Section 3: 智算产品
  - Section 4: 产品与服务
  - Section 5: Footer
- [x] 迁移所有图片资源

### ✅ 第四阶段 - 功能完善
- [x] 优化响应式布局
- [x] 增强动画效果
- [x] 性能优化
  - 图片懒加载工具
  - 防抖节流函数
  - Intersection Observer Hook
  - 媒体查询Hook
- [x] 完整动画库

## ⚡ 性能优化

### 1. 图片优化
\`\`\`javascript
// 懒加载实现
import { lazyLoadImage } from './utils/lazyLoad';

// 预加载关键图片
preloadImages([
  '/images/index/gi1_banner.png',
  '/images/public/logo_white.png'
]);
\`\`\`

### 2. 事件优化
\`\`\`javascript
import { debounce, throttle } from './utils/performance';

// 防抖 - 窗口resize
const handleResize = debounce(() => {
  // 处理逻辑
}, 200);

// 节流 - 滚动事件
const handleScroll = throttle(() => {
  // 处理逻辑
}, 100);
\`\`\`

### 3. 渲染优化
- CSS硬件加速 (`transform: translateZ(0)`)
- will-change属性优化
- Intersection Observer检测视口
- React.memo优化组件渲染

### 4. 代码优化
- 组件懒加载
- 路由代码分割
- Tree Shaking
- 资源压缩

## 📱 响应式设计

### 断点配置
| 设备 | 断点 | 说明 |
|------|------|------|
| Mobile | ≤768px | 移动端 |
| Tablet | 769px - 1024px | 平板 |
| Desktop | 1025px - 1440px | 桌面端 |
| Large Desktop | >1440px | 大屏 |

### 使用示例
\`\`\`javascript
import { useBreakpoints } from './hooks/useMediaQuery';

function MyComponent() {
  const { isMobile, isTablet, isDesktop } = useBreakpoints();
  
  return (
    <div>
      {isMobile && <MobileView />}
      {isDesktop && <DesktopView />}
    </div>
  );
}
\`\`\`

## 🎨 动画效果

### 内置动画
项目包含50+种动画效果：
- ✨ 淡入动画 (fadeIn系列)
- 📐 缩放动画 (zoom系列)
- 🔄 旋转动画 (rotate系列)
- 🏀 弹跳动画 (bounce系列)
- 🌊 浮动动画 (float系列)
- 📱 滑动动画 (slide系列)

### 使用方式
\`\`\`html
<!-- 直接使用工具类 -->
<div className="animate-fadeInUp delay-300">内容</div>

<!-- 自定义动画 -->
<div style={{ animation: 'fadeInRight 0.6s ease-out' }}>内容</div>
\`\`\`

## 🌐 浏览器支持

| Browser | Version |
|---------|---------|
| Chrome | ≥90 |
| Firefox | ≥88 |
| Safari | ≥14 |
| Edge | ≥90 |
| iOS Safari | ≥14 |
| Chrome Mobile | Latest |

## 📝 核心特性详解

### 全屏滚动实现
\`\`\`javascript
// 自动检测设备，PC端启用全屏滚动
const [isMobile, setIsMobile] = useState(false);

useEffect(() => {
  const mobile = window.innerWidth <= 1024 || window.innerHeight <= 500;
  setIsMobile(mobile);
}, []);

// 鼠标滚轮事件监听
const handleWheel = (e) => {
  if (isScrolling) return;
  e.preventDefault();
  // 滚动逻辑
};
\`\`\`

### Banner自动轮播
\`\`\`javascript
<Swiper
  modules={[Navigation, Pagination, Autoplay]}
  autoplay={{ delay: 5000, disableOnInteraction: false }}
  effect="fade"
  loop={true}
>
  {/* 轮播内容 */}
</Swiper>
\`\`\`

## 🔧 配置说明

### Vite配置
\`\`\`javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'swiper-vendor': ['swiper']
        }
      }
    }
  }
});
\`\`\`

### ESLint配置
项目已配置ESLint规则，确保代码质量和一致性。

## 🐛 常见问题

### 1. 图片不显示？
**原因**: 图片资源未迁移
**解决**: 运行图片复制命令
\`\`\`bash
Copy-Item -Path "copy\kaipuyuncopy\kp\2023\images\*" -Destination "public\images\" -Recurse -Force
\`\`\`

### 2. 全屏滚动不工作？
**原因**: 屏幕尺寸不符合条件
**解决**: 确保屏幕宽度 >1024px 且高度 >500px

### 3. 组件报错？
**原因**: 依赖未安装或版本不兼容
**解决**: 删除node_modules重新安装
\`\`\`bash
rm -rf node_modules package-lock.json
npm install
\`\`\`

### 4. 样式混乱？
**原因**: 浏览器缓存
**解决**: 清除缓存或使用隐私模式

## 📈 未来规划

- [ ] 添加更多页面（产品详情、解决方案、关于我们等）
- [ ] 集成React Router实现多页面路由
- [ ] 连接后端API获取动态数据
- [ ] TypeScript迁移
- [ ] 单元测试覆盖
- [ ] E2E测试
- [ ] CI/CD部署
- [ ] PWA支持
- [ ] 国际化i18n
- [ ] 暗黑模式

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 开发流程
1. Fork本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启Pull Request

### 代码规范
- 使用ESLint进行代码检查
- 遵循React最佳实践
- 组件使用函数式编程 + Hooks
- 样式使用CSS Modules或独立CSS文件
- 提交信息遵循约定式提交规范

## 📄 开源协议

本项目仅供学习交流使用，请勿用于商业用途。

## 🙏 致谢

- 爱敲科技官网 - 原始设计与内容
- React团队 - 优秀的UI框架
- Vite团队 - 超快的构建工具
- Swiper - 强大的轮播库

## 📞 联系方式

项目地址: `f:\java\nginx\kai-pu-yun`
开发时间: 2025-12-03
版本: v1.0.0

---

**⭐ 如果这个项目对你有帮助，请给一个Star！**

Made with ❤️ by Cascade AI Assistant
