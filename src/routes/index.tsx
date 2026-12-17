import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  articles,
  copy,
  projects,
  text,
  type Language,
  type Localized,
} from "../components/portfolio/content";
import { EditorialVisual, ProjectCard } from "../components/portfolio/project-card";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ting Zhu 朱紫婷 — AI Product & Strategy" },
      {
        name: "description",
        content:
          "Ting Zhu’s bilingual portfolio: AI product management, data-driven strategy, BuyWise shopping assistant, and evidence-backed brand intelligence.",
      },
      {
        property: "og:title",
        content: "Ting Zhu — Building AI products with data, strategy & empathy",
      },
      {
        property: "og:description",
        content:
          "Selected work, product thinking, and evidence-backed outcomes at the intersection of AI, business, and human experience.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function SectionLabel({ number, title }: { number: string; title: string }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span>{title}</span>
    </div>
  );
}

function Index() {
  const [language, setLanguage] = useState<Language>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const t = (value: Localized) => text(value, language);
  const en = language === "en";
  useEffect(() => {
    setHydrated(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "en" ? "en" : "zh-CN";
  }, [language]);
  return (
    <div className="portfolio" lang={en ? "en" : "zh-CN"}>
      <a href="#main" className="skip-link">
        {en ? "Skip to content" : "跳转到正文"}
      </a>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label={en ? "Ting Zhu home" : "朱紫婷首页"}>
          ting zhu<span className="brand-dot">.</span>
          <span className="wordmark-chinese">朱紫婷</span>
        </a>
        <nav className="desktop-nav" aria-label={en ? "Main navigation" : "主导航"}>
          {copy.nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {t(item)}
            </a>
          ))}
        </nav>
        <div className="header-controls">
          <div className="language-toggle" aria-label={en ? "Language" : "语言"}>
            <button
              aria-label="Switch to English"
              aria-pressed={en}
              onClick={() => setLanguage("en")}
              data-ready={hydrated}
            >
              EN
            </button>
            <span>/</span>
            <button aria-label="切换到中文" aria-pressed={!en} onClick={() => setLanguage("zh")}>
              中文
            </button>
          </div>
          <button
            className="menu-toggle icon-button"
            aria-label={en ? "Toggle menu" : "切换菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label={en ? "Mobile navigation" : "移动导航"}
          >
            {copy.nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {t(item)}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="hero page-width">
          <div className="hero-topline">
            <span className="eyebrow">
              {en
                ? "AI PRODUCT · DATA STRATEGY · PRODUCT THINKING"
                : "AI 产品 · 数据策略 · 产品思考"}
            </span>
            <span className="portfolio-label">
              {en ? "PERSONAL PORTFOLIO" : "个人作品集"} <span>↙</span>
            </span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <h1>
                {en ? (
                  <>
                    Building AI products with <em>data, strategy</em> & empathy
                    <span className="brand-dot">.</span>
                  </>
                ) : (
                  t(copy.headline)
                )}
              </h1>
              <p>{t(copy.intro)}</p>
              <div className="hero-actions">
                <a href="#work" className="button-primary">
                  {t(copy.explore)}
                  <ArrowUpRight size={17} />
                </a>
                <a href="#contact" className="text-link">
                  {t(copy.contact)}
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
            <EditorialVisual />
          </div>
          <div className="hero-bottom">
            <span>{en ? "BUSINESS FIRST. HUMAN ALWAYS." : "从业务出发，始终以人为本。"}</span>
            <a href="#about">
              {en ? "A little more about me" : "进一步了解我"}
              <ArrowDown size={14} />
            </a>
          </div>
        </section>
        <section id="work" className="work-section page-width">
          <SectionLabel number="01" title={en ? "SELECTED WORK" : "精选项目"} />
          <div className="section-heading">
            <h2>
              {en ? (
                <>
                  Ideas, put into <em>practice.</em>
                </>
              ) : (
                <>
                  让想法，成为<em>实践。</em>
                </>
              )}
            </h2>
            <p>
              {en
                ? "A closer look at how I turn complex problems\ninto thoughtful product experiences."
                : "看看我如何将复杂问题\n转化为经过深思的产品体验。"}
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} language={language} />
            ))}
          </div>
        </section>
        <section id="about" className="about-section page-width">
          <SectionLabel number="02" title={en ? "ABOUT ME" : "关于我"} />
          <div className="about-grid">
            <div>
              <h2>{t(copy.aboutTitle)}</h2>
              <p className="about-body">{t(copy.aboutBody)}</p>
              <span className="eyebrow focus-title">{en ? "WHAT I FOCUS ON" : "我的关注领域"}</span>
              <div className="focus-list">
                {copy.focus.map((item) => (
                  <span key={item.en}>
                    <span className="focus-dot" />
                    {t(item)}
                  </span>
                ))}
              </div>
            </div>
            <div className="education">
              <span className="eyebrow">{en ? "EDUCATION & FOUNDATION" : "教育与积累"}</span>
              {copy.education.map((item) => (
                <div className="education-item" key={item.school.en}>
                  <span className="education-mark">↗</span>
                  <h3>{t(item.school)}</h3>
                  <p>{t(item.detail)}</p>
                  {"note" in item && item.note && <p className="education-note">{t(item.note)}</p>}
                </div>
              ))}
              <div className="about-quote">
                <span>↗</span>
                <p>
                  {en
                    ? "Business-oriented data analysis. AI product strategy. Thoughtful solution design."
                    : "面向业务的数据分析，AI 产品策略，以及经过深思的解决方案设计。"}
                </p>
                <small>{en ? "CORE STRENGTHS" : "核心优势"}</small>
              </div>
            </div>
          </div>
        </section>
        <section id="experience" className="experience-section page-width">
          <SectionLabel number="03" title={en ? "EXPERIENCE" : "实践经历"} />
          <div className="section-heading">
            <h2>
              {en ? (
                <>
                  Grounded in <em>real business.</em>
                </>
              ) : (
                <>
                  扎根于<em>真实业务。</em>
                </>
              )}
            </h2>
            <p>
              {en
                ? "Clear ownership. Thoughtful decisions.\nOutcomes with context."
                : "明确的职责，审慎的决策，\n有背景支撑的成果。"}
            </p>
          </div>
          <article className="experience-row">
            <div className="experience-company">
              <span className="eyebrow">
                01 / {en ? "STRATEGY & COMMERCIALIZATION" : "策略与商业化"}
              </span>
              <h3>{en ? "Taobao Flash Sale" : "淘宝闪购"}</h3>
              <p>{en ? "Strategy Product Intern" : "策略产品实习生"}</p>
            </div>
            <div className="experience-detail">
              <h4>
                {en ? "Better supply. More effective traffic." : "提升供给质量，让流量更有效。"}
              </h4>
              <p>
                {en
                  ? "When the entry point moved into Taobao, traffic exposure increased—but advertising revenue did not grow proportionally. The diagnosis focused on traffic utilization efficiency and eligible supply coverage."
                  : "入口迁入淘宝后，流量曝光增加，但广告收入未同比例增长。诊断重点是流量利用效率与可投放供给的覆盖率。"}
              </p>
              <div className="ownership">
                <span>{en ? "INDEPENDENTLY OWNED" : "独立负责"}</span>
                <p>
                  {en
                    ? "Supply-side product admission rules and a tiered evaluation mechanism. Eligibility and quality scoring considered fulfillment rate, negative review rate, inventory stability, creative completeness, and historical conversion, followed by tiering and internal ranking."
                    : "供给侧商品准入规则与分层评估机制。基于履约率、差评率、库存稳定性、素材完整度和历史转化进行准入与质量评分，再进行分层与层内排序。"}
                </p>
              </div>
              <div className="ownership">
                <span>{en ? "CONTRIBUTED TO" : "参与工作"}</span>
                <p>
                  {en
                    ? "Traffic distribution, user segmentation, ranking, frequency control, and creative optimization."
                    : "流量分配、用户分群、排序、频控与素材优化。"}
                </p>
              </div>
              <div className="metrics">
                <div>
                  <strong>
                    +0.92<span>pp</span>
                  </strong>
                  <span>{en ? "CTR" : "点击率"}</span>
                </div>
                <div>
                  <strong>
                    +0.87<span>pp</span>
                  </strong>
                  <span>{en ? "Add-to-cart rate" : "加购率"}</span>
                </div>
                <div>
                  <strong>
                    +37.7<span>%</span>
                  </strong>
                  <span>{en ? "Advertising revenue" : "广告收入"}</span>
                </div>
              </div>
              <p className="metric-note">
                {en
                  ? "Reported outcomes · pp = percentage points · advertising revenue measured across full traffic, not GMV."
                  : "报告结果 · pp 为百分点 · 广告收入为全流量口径，并非 GMV。"}
              </p>
            </div>
          </article>
          <article className="experience-row">
            <div className="experience-company">
              <span className="eyebrow">
                02 / {en ? "AI & BRAND INTELLIGENCE" : "AI 与品牌洞察"}
              </span>
              <h3>{en ? "Zhihu" : "知乎"}</h3>
              <p>{en ? "GEO Model Selection & Evaluation" : "GEO 模型选型与评估"}</p>
            </div>
            <div className="experience-detail">
              <h4>
                {en
                  ? "From generated reports to trustworthy insights."
                  : "从生成报告，到可信洞察。"}
              </h4>
              <p>
                {en
                  ? "Independently owned LLM model selection and evaluation for AI brand visibility / GEO insight reports—not agent evaluation. Built the evaluation around 100 historical human-produced brand reports across industries and company sizes."
                  : "独立负责 AI 品牌可见度 / GEO 洞察报告的大模型选型与评估，而非智能体评估。采用覆盖不同行业与企业规模的 100 份历史人工品牌报告作为评估集。"}
              </p>
              <div className="ownership">
                <span>{en ? "EVALUATION FRAMEWORK" : "评估框架"}</span>
                <p>
                  {en
                    ? "Generation quality, factual consistency, speed, cost, and safety/compliance. Generated insights were paired with source-data traceability. A free diagnostic report can lead to content optimization opportunities."
                    : "生成质量、事实一致性、速度、成本和安全合规。生成洞察配合源数据追溯；免费诊断报告可带来后续内容优化机会。"}
                </p>
              </div>
              <div className="case-result">
                <span>{en ? "ONE BRAND’S AI VISIBILITY" : "一个品牌的 AI 可见度"}</span>
                <strong>
                  10% <ArrowRight size={24} /> 60%
                </strong>
                <p>
                  {en
                    ? "Case result; not solely attributable to model selection."
                    : "案例结果，不能仅归因于模型选型。"}
                </p>
              </div>
            </div>
          </article>
        </section>
        <section id="thinking" className="thinking-section page-width">
          <SectionLabel number="04" title={en ? "THINKING OUT LOUD" : "思考与记录"} />
          <div className="section-heading">
            <h2>
              {en ? (
                <>
                  Notes from the <em>process.</em>
                </>
              ) : (
                <>
                  记录思考的<em>过程。</em>
                </>
              )}
            </h2>
            <p>
              {en
                ? "A space for questions, observations,\nand things worth thinking about."
                : "留给问题、观察，\n以及值得深入思考的事。"}
            </p>
          </div>
          <p className="sample-note">
            {en
              ? "Sample topics below · placeholders for future writing, not published articles."
              : "以下为示例选题 · 为未来写作预留，并非已发表文章。"}
          </p>
          <div className="article-grid">
            {articles.map((article, index) => (
              <article key={article.category.en} className="article-card">
                <span className="eyebrow">{t(article.category)}</span>
                <h3>{t(article.title)}</h3>
                <div>
                  <span>{en ? "SAMPLE · NOT PUBLISHED" : "示例 · 尚未发表"}</span>
                  <span>0{index + 1}</span>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="contact" className="contact-section">
          <div className="page-width">
            <SectionLabel number="05" title={en ? "WHAT’S NEXT" : "期待连接"} />
            <div className="contact-grid">
              <div>
                <h2>
                  {en ? (
                    <>
                      Let’s build something <em>meaningful.</em>
                    </>
                  ) : (
                    <>
                      一起创造
                      <br />
                      <em>有意义的产品。</em>
                    </>
                  )}
                </h2>
                <p>
                  {en
                    ? "Interested in AI products, thoughtful teams, and meaningful conversations. Let’s connect."
                    : "关注 AI 产品、用心的团队与有价值的交流。期待与你连接。"}
                </p>
              </div>
              <div className="contact-links">
                {["Email", "LinkedIn", "GitHub", en ? "Résumé" : "简历"].map((item) => (
                  <div key={item}>
                    <span>{item}</span>
                    <span className="missing-link">
                      {en ? "Add link" : "待添加链接"}
                      <span>＋</span>
                    </span>
                  </div>
                ))}
                <p>
                  {en
                    ? "Contact details and résumé will be added here."
                    : "联系方式与简历将在此补充。"}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer page-width">
        <a className="wordmark" href="#home">
          ting zhu<span className="brand-dot">.</span>
        </a>
        <span>{en ? "Thoughtfully built. Always evolving." : "用心构建，持续成长。"}</span>
        <a className="text-link" href="#home">
          {en ? "Back to top" : "返回顶部"}
          <ArrowUpRight size={15} />
        </a>
      </footer>
    </div>
  );
}
