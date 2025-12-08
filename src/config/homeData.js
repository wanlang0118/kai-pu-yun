// Banner轮播数据
export const banners = [
    {
    id: 4,
    title: '智能体定制开发',
    subtitle: '助力企业数字化转型',
    description: [],
    image: '/images/index/1.mp4',
    link: '#',
    buttonText: '了解更多',
  },
  {
    id: 8,
    title: '内容安全风控平台',
    subtitle: '保障企业信息安全',
    description: [],
    image: '/images/index/2.mp4',
    link: '#',
    buttonText: '立即体验',
  },

  {
    id: 9,
    title: '湖北工业大学协同创新中心',
    subtitle: '创新驱动，高效发展',
    description: [],
    image: '/images/index/3.mp4',
    link: '#',
    buttonText: '了解更多',
  },
  {
    id: 10,
    title: '大模型智能体中台',
    subtitle: '会思考、能决策、可进化的生产力工具',
    description: [],
    image: '/images/index/4.mp4',
    link: '#',
    buttonText: '了解更多',
  },
  {
    id: 2,
    title: '多模态内容生产',
    subtitle: '创意无限，引领智能创作时代',
    description: [],
    image: '/images/index/5.mp4',
    link: '#',
    buttonText: '立即体验',
  },
];

// 新闻数据
export const newsData = {
  featured: {
    image: '/public/images/index/s6_logo_foryou.jpg',
    companyName: '武汉爱敲科技有限公司',
    badge: '工业和信息业发展',
    title: '爱敲科技通过国家级专精特新"小巨人"企业复核',
    description: '爱敲科技有通过国家级专精检测',
    link: '#',
  },
  normal: [
    {
      day: '01',
      month: '2025-12',
      title: '发布“爱敲智脑”工业多模态大模型 2.0',
      description: '参数量突破百亿，在复杂工业场景下的缺陷检测准确率提升至 99.8%',
      link: '#',
    },
    {
      day: '01',
      month: '2025-12',
      title: '获批建设“省级人工智能重点实验室”',
      description: '联合湖北工业大学，深化产教融合，打造中部地区AI技术研发高地',
      link: '#',
    },
    {
      day: '28',
      month: '2024-11',
      title: '赋能制造业，签约多家规上企业',
      description: '凭借自研的 CV 视觉算法，在全国人工智能创新应用大赛中斩获头筹',
      link: '#',
    },
  ],
};

// 多模态大模型能力数据
export const multimodalAbilities = [
  {
    title: '智能问答',
    icon: '💬',
    items: ['通用问答', '行业问答', '文档问答', '...'],
  },
  {
    title: '智能创作',
    icon: '✏️',
    items: ['命题写作', '素材加工', '改写润色', '...'],
  },
  {
    title: '决策优化',
    icon: '📊',
    items: ['情报分析', '逻辑推理', '工具使用', '...'],
  },
  {
    title: '多模态生成',
    icon: '🎨',
    items: ['以文生图', '文生视频', '图生视频', '...'],
  },
  {
    title: '内容理解',
    icon: '🔍',
    items: ['意图识别', '内容审核', '合规审核', '...'],
  },
];

// 解决方案
export const productsServices = [
  { 
    code: 'kwdt', 
    name: '智能体开发', 
    icon: '/images/index/icon_zh_01.png',
    title: '智能体开发',
    description: '基于先进AI技术，为企业定制开发智能客服、智能办公、智能营销等各类智能体，提升企业运营效率。',
    image: '/images/index/icon_nr.png',
    link: '#',
  },
  { 
    code: 'kwai', 
    name: '数字化转型咨询', 
    icon: '/images/index/icon_zh_02.png',
    title: '数字化转型咨询',
    description: '为企业提供数字化转型战略规划、流程优化、技术架构设计等全方位咨询服务，助力企业顺利实现转型。',
    image: '/images/index/icon_AI.png',
    link: '#',
  },
  { 
    code: 'aigc', 
    name: '数据分析平台', 
    icon: '/images/index/icon_zh_03.png',
    title: '数据分析平台',
    description: '构建企业级数据分析平台，整合多源数据，提供数据可视化、智能分析和决策支持，助力企业数据驱动决策。',
    image: '/images/index/icon_jmz.png',
    link: '#',
  },
  { 
    code: 'xndc', 
    name: '虚拟电厂智慧调控平台', 
    icon: '/images/index/icon_zh_04.png',
    title: '虚拟电厂智慧调控平台',
    description: '平台具备资源聚合、监测告警、预测分析、市场交易、调控运营和运营管理等功能，可满足电网企业、新能源发电企业、售电公司以及用电单位等能源行业客户的多样化管理需求。',
    image: '/images/index/icon_dc.png',
    link: '#',
  },
];

// AI+行业数据
export const aiIndustryData = [
  {
    id: 'government',
    title: 'AI+政务',
    icon: 'Monitor',
    description: '利用人工智能技术来提升政府服务的效率和质量，通过智能化手段优化政府决策、管理和服务流程，实现政府治理的现代化。',
    bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=1200&fit=crop',
  },
  {
    id: 'energy',
    title: 'AI+能源',
    icon: 'Zap',
    description: '使用人工智能技术进行能源需求预测、优化电网管理、提升可再生能源的集成效率，实现智能制造和节能减排，实现更安全、更经济、更环保的能源系统。',
    bgImage: 'https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=800&h=1200&fit=crop',
  },
  {
    id: 'media',
    title: 'AI+媒体',
    icon: 'Video',
    description: '通过人工智能技术增强内容创作、智能推荐、自动化编辑和个性化分发，提升媒体内容的生产效率和用户体验。',
    bgImage: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=800&h=1200&fit=crop',
  },
  {
    id: 'security',
    title: 'AI+安全',
    icon: 'Shield',
    description: '利用人工智能技术自动检测和过滤不良信息，实现智能安防监控、网络安全防护和风险预警，保障数字世界的安全稳定。',
    bgImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=1200&fit=crop',
  },
  {
    id: 'culture',
    title: 'AI+大文化',
    icon: 'BookOpen',
    description: '利用AI技术提升文化创意产业的创新能力和市场竞争力，为公众提供更加个性化、多样化的内容产品和服务。',
    bgImage: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&h=1200&fit=crop',
  },
];

// 导航菜单数据 - sectionIndex 对应 FullPageScroll 中的 section 索引
// 0: 首页轮播+新闻, 1: 核心优势, 2: 多模态大模型, 3: 产品与服务, 4: 成功案例, 5: 页脚
export const navigationMenu = [

  { 
    id: 'home', 
    name: '首页', 
    link: '#',
    sectionIndex: 0,
  },
  { 
    id: 'about', 
    name: '关于我们', 
    link: '#',
    sectionIndex: 1,
  },
  { 
    id: 'products', 
    name: '产品服务', 
    link: '#',
    sectionIndex: 2,
  },
  { 
    id: 'solutions', 
    name: '客户案例', 
    sectionIndex: 3,
    link: '#',
  },
  { 
    id: 'news', 
    name: '多模态大模型', 
    link: '#',
    sectionIndex: 4,
  },
];
