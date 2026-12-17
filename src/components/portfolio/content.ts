export type Language = "en" | "zh";
export type Localized = { en: string; zh: string };
export const text = (value: Localized, language: Language) => value[language];
export const copy = {
  nav: [
    { id: "home", en: "Home", zh: "首页" },
    { id: "about", en: "About", zh: "关于" },
    { id: "experience", en: "Experience", zh: "经历" },
    { id: "work", en: "Selected Work", zh: "项目" },
    { id: "thinking", en: "Thinking", zh: "思考" },
    { id: "contact", en: "Contact", zh: "联系" },
  ],
  headline: {
    en: "Building AI products with data, strategy & empathy.",
    zh: "用数据理解业务，用策略解决问题，用 AI 创造更好的产品体验。",
  },
  intro: {
    en: "I'm Ting Zhu (朱紫婷), a product-minded builder exploring the intersection of AI, business, and human-centered experiences.",
    zh: "你好，我是朱紫婷，关注 AI、商业与用户体验的交叉领域，致力于把复杂技术能力转化为真正有价值的产品。",
  },
  explore: { en: "Explore selected work", zh: "查看项目" },
  contact: { en: "Get in touch", zh: "联系我" },
  aboutTitle: {
    en: "Business thinking.\nHuman perspective.",
    zh: "以商业思维思考，\n以用户视角创造。",
  },
  aboutBody: {
    en: "I connect business problems, data signals, and AI capabilities to shape useful products. My strengths lie in business-oriented data analysis, AI product strategy, and solution design.",
    zh: "我将业务问题、数据信号与 AI 能力连接起来，设计真正有用的产品。我的优势在于面向业务的数据分析、AI 产品策略与解决方案设计。",
  },
  focus: [
    { en: "AI Product Management", zh: "AI 产品管理" },
    { en: "LLM Applications & Agents", zh: "大模型应用与智能体" },
    { en: "Data-driven Product Strategy", zh: "数据驱动的产品策略" },
    { en: "Commercialization & Growth", zh: "商业化与增长" },
  ],
  education: [
    {
      school: { en: "Beijing Institute of Technology", zh: "北京理工大学" },
      detail: { en: "Master's student · Public Administration", zh: "公共管理 · 硕士在读" },
    },
    {
      school: { en: "Northeast Agricultural University", zh: "东北农业大学" },
      detail: { en: "Bachelor's · Human Resource Management", zh: "人力资源管理 · 学士" },
      note: {
        en: "Top 5% academically · Recommended for master's admission",
        zh: "学业成绩前 5% · 推荐免试攻读硕士",
      },
    },
  ],
};
// TODO: Supply verified dates, contact URLs, resume file, profile photo (optional), and real project screenshots.
export const missingContent = {
  employmentDates: null,
  graduationDates: null,
  email: null,
  linkedin: null,
  github: null,
  resume: null,
  profilePhoto: null,
  buywiseScreenshots: [],
  geoScreenshots: [],
};
export const demoUrl = "https://buywise-bilingual-shopping-companion.lovable.app";
export type Project = {
  id: string;
  name: Localized;
  category: Localized;
  summary: Localized;
  tags: Localized[];
  problem: Localized;
  journey: Localized;
  decisions: Localized;
  workflow: Localized[];
  lessons: Localized;
};
export const projects: Project[] = [
  {
    id: "buywise",
    name: { en: "BuyWise", zh: "BuyWise" },
    category: { en: "AI Shopping Assistant", zh: "AI 购物助手" },
    summary: {
      en: "From “I like this” to “this fits me.” A personal shopping assistant that turns screenshots, links, and text into clearer requirements and product recommendations.",
      zh: "从“我喜欢这个”到“这个适合我”。将截图、链接与文字转化为清晰的购物需求和商品推荐的个人购物助手。",
    },
    tags: [
      { en: "Multimodal", zh: "多模态" },
      { en: "Agent workflow", zh: "智能体工作流" },
      { en: "Personal project", zh: "个人项目" },
    ],
    problem: {
      en: "Shopping intent often starts with an image or a vague idea, not a precise search query. The product explores how to bridge that gap without making users translate their preferences into filters first.",
      zh: "购物意图往往始于一张图片或模糊想法，而不是精确的搜索词。这个产品探索如何跨越这一鸿沟，让用户不必先把偏好翻译成筛选条件。",
    },
    journey: {
      en: "Share a screenshot, link, or description → clarify preferences → review relevant recommendations → give feedback to refine the next suggestions.",
      zh: "分享截图、链接或描述 → 明确偏好 → 查看相关推荐 → 通过反馈进一步调整推荐。",
    },
    decisions: {
      en: "Support multimodal input; separate requirement understanding from agent planning and tool calling; filter discoveries against user needs; use feedback to dynamically update personalized recommendations. Prototype stack: Lovable, React, TypeScript, DeepSeek API. This is a personal prototype, not a claim of production merchant integrations.",
      zh: "支持多模态输入；将需求理解与智能体规划、工具调用分开；根据用户需求筛选发现的商品；通过反馈动态更新个性化推荐。原型技术栈：Lovable、React、TypeScript、DeepSeek API。这是个人原型，不代表已接入生产级商家系统。",
    },
    workflow: [
      { en: "Multimodal input", zh: "多模态输入" },
      { en: "Understand needs", zh: "理解需求" },
      { en: "Plan & discover", zh: "规划与发现" },
      { en: "Recommend & refine", zh: "推荐与迭代" },
    ],
    lessons: {
      en: "Product reflection: make interpreted requirements visible and editable, keep recommendations explainable, and treat user feedback as a core part of the journey. These are design takeaways, not measured production outcomes.",
      zh: "产品思考：让理解后的需求可见、可编辑，保持推荐的可解释性，并将用户反馈视为旅程的核心环节。这些是设计总结，而非生产环境的量化结果。",
    },
  },
  {
    id: "geo",
    name: { en: "GEO Brand Intelligence", zh: "GEO 品牌洞察" },
    category: { en: "Model Evaluation & Brand Insights", zh: "模型评估与品牌洞察" },
    summary: {
      en: "Making AI-generated brand insights useful, reliable, and traceable. A model evaluation framework grounded in 100 human-produced brand reports.",
      zh: "让 AI 生成的品牌洞察更有用、更可靠、更可追溯。基于 100 份人工撰写品牌报告的模型评估框架。",
    },
    tags: [
      { en: "LLM evaluation", zh: "大模型评估" },
      { en: "GEO", zh: "GEO" },
      { en: "Source traceability", zh: "来源追溯" },
    ],
    problem: {
      en: "AI brand visibility reports need to balance insight quality with factual consistency, response time, cost, and compliance. A fluent report is not necessarily a reliable one.",
      zh: "AI 品牌可见度报告需要在洞察质量、事实一致性、响应时间、成本与合规之间取得平衡。表达流畅并不等于报告可靠。",
    },
    journey: {
      en: "Brand diagnosis → source-backed insight report → identify content optimization opportunities → review visibility changes. A free diagnostic report can open a path to content optimization work.",
      zh: "品牌诊断 → 有来源支持的洞察报告 → 识别内容优化机会 → 观察可见度变化。免费诊断报告可带来后续内容优化机会。",
    },
    decisions: {
      en: "Independently owned LLM model selection and evaluation—not agent evaluation. Used 100 historical human-produced reports across industries and company sizes. Evaluated generation quality, factual consistency, speed, cost, and safety/compliance; paired generated insights with source-data traceability.",
      zh: "独立负责大模型选型与评估，而非智能体评估。采用覆盖不同行业与企业规模的 100 份历史人工品牌报告，从生成质量、事实一致性、速度、成本和安全合规五个维度进行评估；将生成的洞察与可追溯的源数据结合。",
    },
    workflow: [
      { en: "100 reference reports", zh: "100 份参考报告" },
      { en: "Five evaluation dimensions", zh: "五维模型评估" },
      { en: "Model selection", zh: "模型选型" },
      { en: "Traceable insights", zh: "可追溯洞察" },
    ],
    lessons: {
      en: "A case brand's AI visibility increased from 10% to 60%. This is a case result, not evidence that model selection alone caused the improvement. The product lesson: traceability should be part of the report experience, not an afterthought.",
      zh: "一个案例品牌的 AI 可见度从 10% 提升到 60%。这是案例结果，并不证明提升仅由模型选型导致。产品启示：可追溯性应融入报告体验，而不是事后补充。",
    },
  },
];
export const articles = [
  {
    category: { en: "AI Product Notes", zh: "AI 产品笔记" },
    title: {
      en: "The best AI experience starts with a better question.",
      zh: "更好的 AI 体验，从更好的问题开始。",
    },
  },
  {
    category: { en: "Product Strategy", zh: "产品策略" },
    title: {
      en: "Before building the solution, frame the business problem.",
      zh: "构建解决方案之前，先定义业务问题。",
    },
  },
  {
    category: { en: "Data & Growth", zh: "数据与增长" },
    title: { en: "More traffic is not always more value.", zh: "更多流量，并不总是更多价值。" },
  },
  {
    category: { en: "Building in Public", zh: "公开构建" },
    title: {
      en: "What a shopping assistant can teach us about intent.",
      zh: "从购物助手看用户意图的理解。",
    },
  },
];
