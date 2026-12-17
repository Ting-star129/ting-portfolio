# Ting-Portfolio

Build a polished bilingual personal portfolio website for Ting Zhu (朱紫婷), focused on AI Product Manager recruiting and long-term personal brand.

PRODUCT GOAL
This is a public-facing personal portfolio, not a generic resume template. It should help recruiters and product leaders understand her business thinking, AI product execution, and evidence-backed project outcomes within 30 seconds. The visual identity is editorial minimalism with restrained technology accents.

VISUAL SYSTEM
- Editorial / modern magazine aesthetic; warm ivory paper background (#F7F5F0), near-black typography, muted gray, restrained cobalt/steel-blue accent.
- Large elegant typography, generous whitespace, strong grid, thin rules, understated labels, precise alignment.
- Use a refined serif display face for selected headlines paired with a clean sans-serif for body/UI. Avoid excessive gradients, neon, glassmorphism, generic AI illustrations, stock photos of people, and oversized rounded cards.
- Add subtle motion only: gentle reveal, underline transitions, restrained hover states. Respect reduced-motion.
- Responsive desktop/mobile. High-quality accessible contrast and keyboard navigation.
- Bilingual Chinese/English. Add a clear language toggle in the header; both languages must be real localized content, not machine-garbled or duplicated awkwardly. Default English, allow switching to Chinese.

INFORMATION ARCHITECTURE
Create a polished single-page site with anchored navigation:
Home / 首页
About / 关于
Experience / 经历
Selected Work / 项目
Thinking / 思考
Contact / 联系

HOME
Eyebrow: "AI PRODUCT · DATA STRATEGY · PRODUCT THINKING"
Hero headline: "Building AI products with data, strategy & empathy."
Chinese: "用数据理解业务，用策略解决问题，用 AI 创造更好的产品体验。"
Intro: "I'm Ting Zhu (朱紫婷), a product-minded builder exploring the intersection of AI, business, and human-centered experiences."
Chinese equivalent: "你好，我是朱紫婷，关注 AI、商业与用户体验的交叉领域，致力于把复杂技术能力转化为真正有价值的产品。"
CTAs: Explore selected work / 查看项目; Get in touch / 联系我.
Add a quiet editorial abstract visual (typographic composition, geometric data motif, or CSS-built visual), not a fake portrait. Include selected project previews.

ABOUT
Education:
- Beijing Institute of Technology — Master's student in Public Administration.
- Northeast Agricultural University — Bachelor's in Human Resource Management; top 5% academically; admitted to master's study through recommendation.
Core focus: AI Product Management, LLM applications & Agents, Data-driven Product Strategy, Commercialization & Growth.
Strengths: business-oriented data analysis; AI product strategy and solution design.
Do not invent graduation dates, awards, or personal details.

EXPERIENCE
Taobao Flash Sale (淘宝闪购) — Strategy Product Intern.
Accurately distinguish ownership:
- Independently owned supply-side product admission rules and tiered evaluation mechanism.
- Participated in traffic distribution, user segmentation, ranking, frequency control, and creative optimization.
Business context: traffic exposure increased after the entry point moved into Taobao, but ad revenue did not grow proportionally; diagnosis focused on traffic utilization efficiency and eligible supply coverage.
Approach: eligibility rules and quality scoring using fulfillment rate, negative review rate, inventory stability, creative completeness, historical conversion; tiering and internal ranking.
Reported outcomes (preserve units): CTR +0.92 percentage points; add-to-cart rate +0.87 percentage points; full-traffic advertising revenue +37.7%.
Do not claim GMV growth. Commercial revenue here means advertising revenue.

Zhihu (知乎) — GEO model selection and evaluation.
- Independently owned LLM model selection and evaluation for AI brand visibility / GEO insight reports (not agent evaluation).
- Evaluation set: 100 historical human-produced brand reports across industries and company sizes.
- Evaluation dimensions: generation quality, factual consistency, speed, cost, safety/compliance.
- Report experience: generated insights paired with source-data traceability.
- Case result: one brand's AI visibility improved from 10% to 60%; do not imply this was solely caused by model selection.
- Business context: free diagnostic report can lead to content optimization opportunities.
Do not invent employment dates, exact company sub-team, or unsupported metrics.

SELECTED WORK / PROJECTS
Feature project 1: BuyWise — AI Shopping Assistant.
Description: a personal shopping assistant that turns screenshots, links, and text into shopping requirements and product recommendations.
Capabilities: multimodal input; requirement understanding; agent planning and tool calling; product discovery/filtering; personalized recommendations; dynamic updates from user feedback.
Stack: Lovable, React, TypeScript, DeepSeek API.
Live demo link: https://buywise-bilingual-shopping-companion.lovable.app
Make the demo link a real external link. Add a project case-study section/page or modal with problem, user journey, product decisions, workflow, prototype screenshots placeholders, lessons. Do not claim integrations or production capabilities not established.

Feature project 2: GEO Brand Intelligence.
Description: model evaluation and AI-generated brand insight report experience.
Show methodology: 100-report evaluation set, dimensions of quality/factuality/latency/cost/compliance, source-data traceability.
Create a clean methodology visual / workflow diagram using CSS/SVG, with no fabricated data visualizations. Add clearly marked slots for screenshots to be replaced later.

THINKING
Create a thoughtful editorial section with categories: AI Product Notes, Product Strategy, Data & Growth, Building in Public. Use clearly labeled sample/placeholder article cards only; do not fabricate published articles, dates, or claims. Make it easy to edit later.

CONTACT
Headline: "Let's build something meaningful."
Add editable placeholders for email, LinkedIn, GitHub, and resume download. Do not invent contact links or email addresses. Use clearly marked "Add link" placeholders where missing.

FUNCTIONAL / TECHNICAL
- Build complete responsive single-page experience with working anchor nav, language switcher, mobile menu, project detail navigation, accessible buttons, and functional external BuyWise demo link.
- Use reusable components and maintainable typed content data.
- No backend, auth, database, AI API key, or paid integrations needed for this portfolio MVP.
- Use local CSS/SVG decorative visuals and tasteful placeholders rather than unrelated stock images.
- SEO title and description, Open Graph basics, favicon placeholder.
- Add clear TODO comments / content constants for missing resume dates, email, LinkedIn, GitHub, profile photo, and real project screenshots.
- Do not publish automatically.
- Prioritize high visual quality and complete content structure. Do not invent employment dates, contact information, credentials, or achievements.
After implementation, check for responsive issues, broken links, missing translations, and console errors.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1c9b7338-635b-44a4-8619-e3c66b2eabe6).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
