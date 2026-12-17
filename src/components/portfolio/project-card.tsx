import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDown, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { demoUrl, text, type Language, type Project } from "./content";

export function EditorialVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`editorial-visual ${compact ? "compact" : ""}`} aria-hidden="true">
      <div className="visual-grid" />
      <span className="visual-caption">HUMAN INTENT × MACHINE INTELLIGENCE</span>
      <div className="orbital orbital-one" />
      <div className="orbital orbital-two" />
      <div className="orbital orbital-three" />
      <div className="visual-letter">
        a<span>i</span>
        <span className="visual-star">✳</span>
      </div>
      <span className="visual-point point-one" />
      <span className="visual-point point-two" />
      <span className="visual-bottom">DATA → INSIGHT → IMPACT</span>
      <span className="visual-coordinate">
        AI / PRODUCT
        <br />A STUDY IN CONNECTION
      </span>
    </div>
  );
}

function ProjectArtwork({ project, language }: { project: Project; language: Language }) {
  return project.id === "buywise" ? (
    <div className="buywise-art" aria-hidden="true">
      <span className="art-label">BUYWISE / PRODUCT EXPLORATION</span>
      <div className="shopping-note">
        <span className="note-dot" />
        <span>{language === "en" ? "Something that feels like me." : "找到适合我的好物。"}</span>
        <ArrowUpRight size={17} />
      </div>
      <div className="shopping-result">
        <span className="result-icon">
          b<span>↗</span>
        </span>
        <div>
          <span className="art-small">
            {language === "en" ? "UNDERSTANDING YOUR INTENT" : "理解你的购物意图"}
          </span>
          <strong>
            {language === "en" ? "Less searching.\nBetter finding." : "少一点搜索，\n多一点发现。"}
          </strong>
        </div>
      </div>
      <span className="art-foot">
        {language === "en" ? "INPUT → UNDERSTAND → DISCOVER → REFINE" : "输入 → 理解 → 发现 → 迭代"}
      </span>
    </div>
  ) : (
    <div className="geo-art" aria-hidden="true">
      <span className="art-label">GEO / METHODOLOGY</span>
      <div className="geo-heading">
        <span>100</span>
        <p>{language === "en" ? "human-produced\nreference reports" : "份人工撰写的\n参考报告"}</p>
      </div>
      <div className="dimension-list">
        {(language === "en"
          ? ["Quality", "Factuality", "Latency", "Cost", "Compliance"]
          : ["质量", "事实性", "速度", "成本", "合规"]
        ).map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="geo-line">
        <span>{language === "en" ? "EVALUATE" : "评估"}</span>
        <ArrowRight size={17} />
        <span>{language === "en" ? "SELECT" : "选型"}</span>
        <ArrowRight size={17} />
        <span>{language === "en" ? "TRACE" : "追溯"}</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, language }: { project: Project; language: Language }) {
  const t = (value: { en: string; zh: string }) => text(value, language);
  return (
    <article className="project-card">
      <ProjectArtwork project={project} language={language} />
      <div className="project-info">
        <div className="project-category">
          <span>{t(project.category)}</span>
          <span>0{project.id === "buywise" ? "1" : "2"}</span>
        </div>
        <h3>{t(project.name)}</h3>
        <p>{t(project.summary)}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <span key={tag.en}>{t(tag)}</span>
          ))}
        </div>
        <div className="project-actions">
          <Dialog.Root>
            <Dialog.Trigger className="text-link">
              {language === "en" ? "Read case study" : "查看项目案例"}
              <ArrowRight size={16} />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="dialog-overlay" />
              <Dialog.Content className="case-dialog">
                <div className="dialog-top">
                  <span className="eyebrow">
                    {language === "en" ? "PROJECT CASE STUDY" : "项目案例"}
                  </span>
                  <Dialog.Close
                    className="icon-button"
                    aria-label={language === "en" ? "Close case study" : "关闭项目案例"}
                  >
                    <X size={22} />
                  </Dialog.Close>
                </div>
                <Dialog.Title>{t(project.name)}</Dialog.Title>
                <Dialog.Description>{t(project.summary)}</Dialog.Description>
                <div className="case-section">
                  <h4>{language === "en" ? "01 / The problem" : "01 / 问题定义"}</h4>
                  <p>{t(project.problem)}</p>
                </div>
                <div className="case-section">
                  <h4>{language === "en" ? "02 / User journey" : "02 / 用户旅程"}</h4>
                  <p>{t(project.journey)}</p>
                </div>
                <div className="case-section">
                  <h4>{language === "en" ? "03 / Product decisions" : "03 / 产品决策"}</h4>
                  <p>{t(project.decisions)}</p>
                </div>
                <div className="workflow">
                  {project.workflow.map((step, index) => (
                    <div key={step.en}>
                      <span>0{index + 1}</span>
                      <strong>{t(step)}</strong>
                      {index < project.workflow.length - 1 && <ArrowDown size={15} />}
                    </div>
                  ))}
                </div>
                <div className="screenshot-slot">
                  <span>＋</span>
                  <strong>
                    {language === "en" ? "Project screenshots · to be added" : "项目截图 · 待补充"}
                  </strong>
                  <p>
                    {language === "en"
                      ? "Reserved for real prototype screens. Not a product screenshot."
                      : "此处预留真实原型截图，非产品截图。"}
                  </p>
                </div>
                <div className="case-section">
                  <h4>{language === "en" ? "04 / Lessons & context" : "04 / 思考与背景"}</h4>
                  <p>{t(project.lessons)}</p>
                </div>
                {project.id === "buywise" && (
                  <a
                    className="button-primary"
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {language === "en" ? "Explore live demo" : "体验在线演示"}
                    <ArrowUpRight size={17} />
                  </a>
                )}
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
          {project.id === "buywise" && (
            <a className="text-link" href={demoUrl} target="_blank" rel="noopener noreferrer">
              {language === "en" ? "Live demo" : "在线演示"}
              <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
