import Link from "next/link";
import type { Metadata } from "next";
import LazyVideo from "@/components/LazyVideo";
import CaseSideNav from "@/components/CaseSideNav";

const sectionItems = [
  { id: "overview",   label: "概述" },
  { id: "research",   label: "研究" },
  { id: "design",     label: "设计" },
  { id: "reflection", label: "反思" },
];

export const metadata: Metadata = {
  title: "Subflow — UX Case Study",
  description: "Subflow：面向视频创作者的 AI 字幕生成与编辑平台。用户研究、产品设计与 MVP 交付全过程。",
};

/* ── Data ─────────────────────────────────────────────── */


const decisions: {
  id: string;
  title: string;
  image: string;
  paragraphs: string[];
  bullets?: { title: string; desc: string }[];
}[] = [
  {
    id: "01",
    title: "转录提示词",
    image: "/subflow/prompt.mp4",
    paragraphs: [
      "AI 转录在处理品牌名、嘉宾姓名、垂直领域术语和网络词汇时，往往依赖音频本身进行判断。实际上，许多语音识别模型已支持在 API 层接收提示词或词汇上下文，但目前大多数工具仍未将这一功能产品化。",
      "Subflow 将这一底层技术能力转化为直观的配置控件，并将其部署于视频上传后、转录启动前的关键任务节点，让用户能在生成前控制 AI 输出方向。为了降低认知门槛，界面以自然语言为主入口，并辅以结构化的参数设置：",
    ],
    bullets: [
      {
        title: "自然语言输入，降低表达成本",
        desc: "支持用户以自然语言直接描述视频主题及核心术语，为初稿设定更明确的识别范围与语义边界。",
      },
      {
        title: "占位示例，降低空白输入压力",
        desc: "输入区域内置场景化的占位文本（例如：“两位主持人评测摄影机，讨论动态范围、色彩科学与传感器尺寸”），直观地引导用户理解输入规范，以及输入内容与转录结果之间的逻辑关联。",
      },
      {
        title: "结构化快捷菜单，补充关键约束",
        desc: "在主输入框周边提供 Language（语种）、Speaker（讲者标识）、Glossary（词汇表）等快捷配置项。作为自然语言描述的有效补充，避免长文本输入的冗余，提升整体配置效率。",
      },
    ],
  },
  {
    id: "02",
    title: "AI 置信度可视化",
    image: "/subflow/confidence.mp4",
    paragraphs: [
      "即便具备上游上下文，AI 转录仍无法完全避免误差。研究表明，用户耗时的核心不在于修改动作本身，而在于无法预判错误位置，进而导致注意力被平均分配至所有输出结果。",
      "设计重点因此转化为：如何协助用户更高效地验证 AI 输出，而非一味追求绝对准确。语音转录模型会为生成的每个词汇计算置信度分数，本设计将这一通常被隐藏的不确定性转化为导航信息，从而在模型不完美的前提下提升工作效率。",
      "在交互方式上，早期曾测试弹窗方案（点击标记词弹出建议），但这会增加操作步骤并打断校对节奏。进一步分析表明，字幕编辑属于高频微调任务，用户的核心操作为重听、判断和修改。最终方案采用内联编辑：低置信度词汇在正文中予以高亮提示，点击目标词语显示内联建议，用户可通过 Tab 键快捷确认或直接输入覆盖。",
    ],
  },
  {
    id: "03",
    title: "时间码与讲者编辑",
    image: "/subflow/timecode.mp4",
    paragraphs: [
      "用户调研指出，时间码调整耗时最长。传统时间轴拖拽高度依赖视觉估算，用户需经历拖拽、试听、微调、再次预览的循环，时间成本较高。",
      "当前 MVP 版本将时间调整拆解为两个明确步骤：利用双柄滑块快速锁定范围，并通过微调按钮以 1 帧为单位进行精准控制。这种分步操作将模糊估算转化为具备高控制感的过程，有效减少了反复预览的次数。",
    ],
  },
  {
    id: "04",
    title: "安全区预览",
    image: "/subflow/safezone.mp4",
    paragraphs: [
      "主流短视频平台常在特定区域叠加界面元素，如互动按钮与平台自带字幕。若生成字幕落入这些区域，发布后将被遮挡，而此问题在编辑阶段往往不可见。",
      "为此，视频预览区内置了安全区叠加层。开启后，系统以遮罩形式呈现各平台的界面覆盖范围。创作者可依据目标发布平台切换对应的安全区，直接在预览中排查字幕位置冲突，不增加额外的操作负担。",
    ],
  },
];

/* ── Page ─────────────────────────────────────────────── */

export default function SubflowCaseStudy() {
  return (
    <main className="bg-bg text-fg min-h-screen">
      <CaseSideNav items={sectionItems} />

      {/* ── Sticky nav ── */}
      <nav className="sticky top-0 z-50 border-b border-[color:var(--fx-border-card)] bg-white/80 backdrop-blur-md">
        <div className="max-w-[680px] mx-auto px-6 md:px-0 h-[52px] flex items-center justify-between">
          <Link href="/#ux" className="text-[12px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">
            ← Work
          </Link>
          <span className="text-[11px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">约 5 分钟</span>
        </div>
      </nav>

      <article className="max-w-[680px] mx-auto px-6 md:px-0 pt-14 md:pt-20 pb-28 md:pb-36">

        {/* ── Header ── */}
        <header className="mb-14 md:mb-16">
          {/* Article eyebrow — matches homepage SectionLabel weight/scale */}
          <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.16em] text-[color:var(--fx-fg-muted)]">
            UX Design · 个人项目
          </p>

          <h1
            className="font-[family-name:var(--font-jakarta)] font-semibold leading-none tracking-[-0.03em] text-[color:var(--fx-fg)] mb-4"
            style={{ fontSize: "clamp(32px, 5vw, 40px)" }}
          >
            Subflow
          </h1>

          <p className="mb-12 text-[14px] font-medium leading-6 text-[color:var(--fx-fg-muted)]">
            面向视频创作者的 AI 字幕生成与编辑平台
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 pt-8 border-t border-[color:var(--fx-border-card)]">
            {[
              { label: "角色", value: "独立设计师" },
              { label: "阶段", value: "MVP" },
              { label: "工具", value: "Figma · Claude Code" },
              { label: "年份", value: "2026" },
            ].map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1.5">
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[color:var(--fx-fg-muted)]">
                  {label}
                </span>
                <span className="text-[14px] font-medium leading-5 text-[color:var(--fx-fg)]">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </header>

        {/* ── Body ── */}
        <div className="flex flex-col gap-14 md:gap-18">

          {/* 项目概述 */}
          <Section id="overview" label="项目概述">
            <p className="body-p">
              Subflow 是一款面向视频创作者的 AI 字幕生成与编辑平台。通过"转录前上下文介入"与"转录后置信度可视化"设计，协助创作者完成音视频转录、字幕校对编辑，将 AI 转录结果高效转化为符合发布标准的专业视频字幕。
            </p>
            <div className="mt-6">
              <LazyVideo
                src="/subflow/demo.webm"
                poster="/subflow/demo-poster.webp"
                className="w-full"
                style={{ border: "1px solid var(--fx-border-card)" }}
              />
            </div>
          </Section>

          {/* 问题背景 */}
          <Section id="problem" label="问题背景">
            <p className="body-p">
              在短视频与流媒体内容高频更迭的背景下，视频制作效率已成为创作者的核心竞争力。目前的音视频处理工具普遍集成了 AI 自动转录和基础字幕包装功能，但在实际生产环境中，字幕不仅是语音的文字映射，还承载着信息传达、视觉呈现与节奏控制的多重职能。
            </p>
            <p className="body-p">
              合格的视频字幕需同时满足<strong className="text-fg font-semibold">文本准确性</strong>、<strong className="text-fg font-semibold">时间轴对齐</strong>、<strong className="text-fg font-semibold">视觉样式表达</strong>以及<strong className="text-fg font-semibold">跨平台发布适配</strong>等多维度标准。因此，现有的 AI 自动转录能力并不能完全覆盖创作者的完整工作流。如何在自动转录的基础上，优化生成后的文本处理与视觉调整流程，是当前字幕编辑体验中的关键课题。
            </p>
          </Section>

          {/* 研究与发现 */}
          <Section id="research" label="研究与发现">
            <SubSection title="竞品分析">
              <p className="body-p">
                当前市场的相关工具大致可分为两类：<strong className="text-fg font-semibold">转录与文稿导向</strong>（如 Descript、Otter）与<strong className="text-fg font-semibold">创作与发布导向</strong>（如 VEED、Submagic、Captions）。前者侧重高准确率的文本转写与文稿级编辑，视觉样式定制能力有限；后者侧重动态字幕与视觉包装，对转录初稿的细致校对支持不足。
              </p>
              <p className="body-p">
                由此可见，当自动转录逐渐成为行业基础能力，产品的核心差异点已由"自动生成速度"转向"生成结果的后续处理体验"。这为兼顾文本校对与视频呈现的综合性字幕编辑平台提供了设计机会。
              </p>
              <CompetitiveMatrix />
            </SubSection>

            <SubSection title="用户研究">
              <p className="body-p">
                对 9 位视频创作者进行开放式访谈，并要求受访者还原最近一次的字幕制作流程。
              </p>
              <p className="body-p">
                结果显示，主要耗时集中在<strong className="text-fg font-semibold">文本校对</strong>与<strong className="text-fg font-semibold">时间码调整</strong>。其中文本校对约占总制作时间的 <strong className="text-fg font-semibold">30% 至 50%</strong>，主要错误源于系统对网络热词、文化背景词、专有名词及品牌名称的误识别。时间码调整则需要创作者在预览与微调之间反复切换，以确认字幕节奏是否与音频和画面匹配，交互成本极高。
              </p>
            </SubSection>

            <SubSection title="工作流阶段分析">
              <WorkflowTable />
            </SubSection>
          </Section>

          {/* 核心洞察 */}
          <Section id="insight" label="核心洞察">
            <p className="body-p">
              将竞品分析与用户研究进一步归纳后，可以看到字幕编辑的体验问题并不只发生在自动转录本身，而是贯穿于<strong className="text-fg font-semibold">生成前输入、生成后校验，以及从文本到视频成品的编辑承接</strong>三个层面。
            </p>
            <p className="body-p">
              <strong className="text-fg font-bold">上游输入层：AI 缺乏任务上下文。</strong>模型在处理视频时，对主题、讲者、专业词汇和文化语境缺乏背景认知，导致部分可预防错误在转录生成阶段产生。
            </p>
            <p className="body-p">
              <strong className="text-fg font-bold">结果校验层：AI 输出的不确定性没有转化为用户可用的反馈信号。</strong>字幕生成后，创作者难以识别校对优先级，只能对整段字幕投入均等注意力，导致文本校对仍然占用大量制作时间。
            </p>
            <p className="body-p">
              <strong className="text-fg font-bold">编辑整合层：转录结果与最终视频成品之间缺少连续的编辑支持。</strong>自动转录生成的是文本初稿，但创作者真正需要的是能够进入视频成片流程的字幕资产。
            </p>
            <p className="body-p">
              因此，Subflow 的设计重点不是继续强化自动生成，而是在 AI 字幕流程中建立<strong className="text-fg font-semibold">清晰的输出验证机制与一体化编辑体验</strong>：生成前让任务上下文参与转录判断，生成后将模型置信度转化为可感知的视觉反馈，并通过连续的编辑流程帮助创作者将转录初稿处理为可发布的视频字幕。
            </p>
            <ProblemStructure />
          </Section>

          {/* 核心设计 */}
          <Section id="design" label="核心设计">
            <div className="flex flex-col">
              {decisions.map((d) => (
                <div key={d.id} className="pt-10 md:pt-12 border-t border-[color:var(--fx-border-card)] first:border-t-0 first:pt-0">
                  <span
                    aria-hidden="true"
                    className="mb-3 block font-[family-name:var(--font-jakarta)] text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-[color:var(--fx-fg-muted)]"
                  >
                    {d.id}
                  </span>
                  <h3 className="mb-7 text-[20px] font-black leading-5 text-[color:var(--fx-fg)]">
                    {d.title}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {d.paragraphs.map((p, i) => (
                      <p key={i} className="body-p">{p}</p>
                    ))}
                  </div>
                  {d.bullets && (
                    <div className="flex flex-col gap-4 mt-4">
                      {d.bullets.map((b, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="shrink-0 pt-0.5 text-[13px] text-[color:var(--fx-fg-muted)]">—</span>
                          <p className="body-p">
                            <strong className="font-semibold text-[color:var(--fx-fg)]">{b.title}</strong>：{b.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {d.image && (
                    <div className="mt-6 pb-10 md:pb-12">
                      <LazyVideo
                        src={d.image}
                        className="w-full"
                        style={{ border: "1px solid var(--fx-border-card)" }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Section>



          {/* 回顾与反思 */}
          <Section id="reflection" label="回顾与反思">
            <p className="body-p">
              在 AI 产品设计领域，行业常优先关注生成速度、模型准确率与自动化程度。本项目实践表明，在 AI 输出不可避免存在误差的前提下，协助用户对输出结果建立信任与掌控感同样关键。转录提示词与置信度可视化的核心目的并非替代用户决策，而是赋能用户更高效地理解、验证与修正 AI 的输出内容。
            </p>
            <p className="body-p">
              目前项目仍存在一处设计缺口：提示词输入缺乏明确的反馈回路。用户提供上下文后，系统未能直观展示哪些转录结果因此得到了优化。这种干预效果的不可见性，增加了用户建立系统信任的难度。
            </p>
            <SubSection title="后续方向">
              <div className="border-y border-[color:var(--fx-border-card)] divide-y divide-[color:var(--fx-border-card)]">
                {[
                  {
                    title: "多语言支持",
                    desc: "当前流程将不同语言视为独立项目处理。支持双语轨道与原始字幕并行编辑，是产品下一阶段的核心演进方向。",
                  },
                  {
                    title: "多人同时发言场景",
                    desc: "现有数据模型基于字幕块的线性排列假设，无法有效处理时间码重叠。解决该问题需重构基础架构，以支持双轨时间结构、字幕位置独立分区及多讲者的差异化样式设置。",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-5 py-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[14px] font-semibold leading-5 text-[color:var(--fx-fg)]">
                        {item.title}
                      </span>
                      <span className="text-[14px] font-medium leading-6 text-[color:var(--fx-fg-muted)]">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </SubSection>
          </Section>

        </div>

        {/* ── Footer nav ── */}
        <div className="mt-20 md:mt-24 pt-8 border-t border-[color:var(--fx-border-card)] flex items-center justify-between">
          <Link href="/#ux" className="text-[12px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">
            ← Back to Work
          </Link>
          <span className="text-[11px] font-medium leading-5 text-[color:var(--fx-fg-muted)]">© 2026 蔡言</span>
        </div>

      </article>
    </main>
  );
}

/* ── Layout helpers ────────────────────────────────────── */

function Section({
  id,
  label,
  children,
}: {
  id?: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="mb-6 md:mb-8 text-[20px] font-black leading-5 text-[color:var(--fx-fg)]">
        {label}
      </h2>
      <div className="flex flex-col gap-5">{children}</div>
    </section>
  );
}

function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 pt-7 first:pt-0">
      <h3 className="text-[15px] font-semibold leading-6 tracking-[-0.005em] text-[color:var(--fx-fg)]">
        {title}
      </h3>
      {children}
    </div>
  );
}

/* ── Workflow table ────────────────────────────────────── */

function WorkflowTable() {
  const rows = [
    {
      phase: "导入媒体文件",
      problem: "文件格式与来源多样，容易出现导入障碍。",
      opportunity: "明确支持的格式范围，提供清晰的错误提示。",
      focus: false,
    },
    {
      phase: "生成转录文稿",
      problem: "特定领域词汇与文化背景词识别失败率高。",
      opportunity: "转录前提供上下文输入。",
      focus: false,
    },
    {
      phase: "校对与样式精修",
      problem: "需要逐句核对，无法快速定位高误差区域；时间码细调耗时最长。",
      opportunity: "将模型置信度呈现给用户，实现时间轴与文稿联动编辑。",
      focus: true,
    },
    {
      phase: "多语字幕",
      problem: "译文需要二次修订；网络词汇与文化背景词难以处理。",
      opportunity: "界定为 MVP 范围外，作为后续演进方向。",
      focus: false,
    },
    {
      phase: "预览与导出",
      problem: "平台界面遮挡区域在编辑阶段不可见，发布后才暴露问题。",
      opportunity: "在导出前将平台安全区可视化。",
      focus: false,
    },
  ];

  const thStyle: React.CSSProperties = {
    fontFamily: "var(--font-pingfang)",
    fontSize: 10,
    letterSpacing: "0.2em",
    textTransform: "uppercase",
    color: "var(--fx-fg-muted)",
    padding: "10px 14px",
    textAlign: "left",
    fontWeight: 500,
  };

  const tdStyle: React.CSSProperties = {
    fontFamily: "var(--font-pingfang)",
    fontSize: 13,
    lineHeight: 1.7,
    padding: "12px 14px",
    verticalAlign: "top",
    color: "var(--fx-fg-muted)",
    fontWeight: 500,
  };

  const tdPhaseStyle: React.CSSProperties = {
    ...tdStyle,
    fontSize: 13,
    color: "var(--fx-fg)",
    fontWeight: 600,
    whiteSpace: "nowrap",
  };

  return (
    <div className="border border-[color:var(--fx-border-card)] overflow-x-auto">
      <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 480 }}>
        <thead>
          <tr style={{ borderBottom: "1px solid var(--fx-border-card)" }}>
            <th style={{ ...thStyle, width: "28%" }}>工作流阶段</th>
            <th style={{ ...thStyle, borderLeft: "1px solid var(--fx-border-card)" }}>核心问题</th>
            <th style={{ ...thStyle, borderLeft: "1px solid var(--fx-border-card)" }}>设计机会</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.phase}
              style={{
                borderBottom: i < rows.length - 1 ? "1px solid var(--fx-border-card)" : "none",
                background: row.focus ? "var(--fx-surface-subtle)" : "transparent",
              }}
            >
              <td style={tdPhaseStyle}>
                {row.focus && (
                  <span
                    style={{
                      display: "inline-block",
                      marginBottom: 4,
                      fontSize: 9,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--fx-fg)",
                      fontFamily: "var(--font-pingfang)",
                    }}
                  >
                    最耗时
                  </span>
                )}
                <br style={row.focus ? undefined : { display: "none" }} />
                {row.phase}
              </td>
              <td style={{ ...tdStyle, borderLeft: "1px solid var(--fx-border-card)" }}>{row.problem}</td>
              <td style={{ ...tdStyle, borderLeft: "1px solid var(--fx-border-card)" }}>{row.opportunity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ── Problem structure ─────────────────────────────────── */

function ProblemStructure() {
  const W = 680;
  const H = 480;
  const accent = "var(--fx-fg)";
  const fg = "var(--fx-fg)";
  const edge = "var(--fx-border-card)";
  const muted = "var(--fx-fg-muted)";

  const stages = ["上传", "转录", "校对", "导出"];
  const boxW = 150;
  const boxH = 48;
  const startX = 10;
  const gap = (W - startX * 2 - boxW * stages.length) / (stages.length - 1);
  const xs = stages.map((_, i) => startX + i * (boxW + gap));

  const workflowY = 30;
  const insightY = 150;
  const designY = 320;
  const zoneH = 92;

  const groups = [
    {
      stageIdx: 1,
      eyebrow: "上游输入层",
      problem: "AI 缺乏任务上下文",
      designEyebrow: "设计方向 01",
      designTitle: "事前干预",
    },
    {
      stageIdx: 2,
      eyebrow: "结果校验层",
      problem: "缺少反馈信号",
      designEyebrow: "设计方向 02",
      designTitle: "暴露不确定性",
    },
    {
      stageIdx: 3,
      eyebrow: "编辑整合层",
      problem: "缺少编辑承接",
      designEyebrow: "设计方向 03",
      designTitle: "一体化编辑",
    },
  ];

  return (
    <div className="border border-[color:var(--fx-border-card)] bg-white" style={{ width: "100%" }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block"
        role="img"
        aria-label="核心洞察结构图：从工作流阶段映射到问题层级与设计方向"
      >
        {/* Workflow row (top) */}
        {stages.map((s, i) => {
          const isHighlight = i > 0;
          return (
            <g key={s}>
              <rect
                x={xs[i]}
                y={workflowY}
                width={boxW}
                height={boxH}
                fill="none"
                stroke={edge}
                strokeWidth={1}
              />
              <text
                x={xs[i] + boxW / 2}
                y={workflowY + boxH / 2 + 5}
                textAnchor="middle"
                fontFamily="var(--font-pingfang)"
                fontSize="14"
                fontWeight={isHighlight ? 700 : 400}
                fill={isHighlight ? fg : muted}
              >
                {s}
              </text>
            </g>
          );
        })}

        {/* Stage-to-stage arrows */}
        {stages.slice(0, -1).map((_, i) => {
          const arrowX = xs[i] + boxW + gap / 2;
          const arrowY = workflowY + boxH / 2;
          return (
            <polyline
              key={i}
              points={`${arrowX - 4},${arrowY - 4} ${arrowX + 2},${arrowY} ${arrowX - 4},${arrowY + 4}`}
              fill="none"
              stroke={muted}
              strokeWidth={1.25}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {/* Insight + Design groups */}
        {groups.map((g, i) => {
          const stageCenterX = xs[g.stageIdx] + boxW / 2;
          const zoneX = xs[g.stageIdx];
          const zoneCenterX = zoneX + boxW / 2;
          return (
            <g key={i}>
              {/* Stage -> Insight connector */}
              <line
                x1={stageCenterX}
                y1={workflowY + boxH}
                x2={stageCenterX}
                y2={insightY}
                stroke={muted}
                strokeWidth={1}
                strokeDasharray="3 3"
              />

              {/* Insight zone */}
              <rect x={zoneX} y={insightY} width={boxW} height={zoneH} fill="none" stroke={edge} strokeWidth={1} />
              <text x={zoneCenterX} y={insightY + 28} textAnchor="middle" fontFamily="var(--font-pingfang)" fontSize="9" letterSpacing="2" fontWeight={600} fill={muted}>
                {g.eyebrow}
              </text>
              <text x={zoneCenterX} y={insightY + 60} textAnchor="middle" fontFamily="var(--font-pingfang)" fontSize="14" fontWeight={700} fill={fg}>
                {g.problem}
              </text>

              {/* Insight -> Design connector with arrowhead */}
              <line
                x1={zoneCenterX}
                y1={insightY + zoneH}
                x2={zoneCenterX}
                y2={designY}
                stroke={muted}
                strokeWidth={1.25}
              />
              <polyline
                points={`${zoneCenterX - 5},${designY - 6} ${zoneCenterX},${designY} ${zoneCenterX + 5},${designY - 6}`}
                fill="none"
                stroke={muted}
                strokeWidth={1.25}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Design zone */}
              <rect x={zoneX} y={designY} width={boxW} height={zoneH} fill={fg} fillOpacity={0.06} stroke={edge} strokeWidth={1} />
              <text x={zoneCenterX} y={designY + 28} textAnchor="middle" fontFamily="var(--font-pingfang)" fontSize="9" letterSpacing="2" fontWeight={600} fill={accent}>
                {g.designEyebrow}
              </text>
              <text x={zoneCenterX} y={designY + 60} textAnchor="middle" fontFamily="var(--font-pingfang)" fontSize="14" fontWeight={700} fill={fg}>
                {g.designTitle}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ── Competitive matrix ────────────────────────────────── */

function CompetitiveMatrix() {
  const W = 400;
  const H = 400;
  const padL = 44;
  const padR = 24;
  const padT = 24;
  const padB = 44;
  const x1 = padL;
  const x2 = W - padR;
  const y1 = padT;
  const y2 = H - padB;

  const toX = (v: number) => x1 + (v / 100) * (x2 - x1);
  const toY = (v: number) => y2 - (v / 100) * (y2 - y1);

  const products: {
    name: string;
    logo: string;
    x: number;
    y: number;
    anchor?: "start" | "end" | "middle";
    dy?: number;
  }[] = [
    { name: "Descript", logo: "/subflow/Descripts_logo.jpeg", x: 90, y: 32, dy: -18 },
    { name: "Otter", logo: "/subflow/Otter_logo.jpeg", x: 72, y: 12, dy: 22 },
    { name: "VEED", logo: "/subflow/Veed_logo.png", x: 36, y: 62, dy: -18 },
    { name: "Submagic", logo: "/subflow/submagic_logo.jpg", x: 14, y: 92, dy: 22 },
    { name: "Captions", logo: "/subflow/Captions_logo.jpg", x: 24, y: 78, dy: 22 },
  ];

  const logoR = 12;

  return (
    <div className="border border-edge bg-bg" style={{ width: "100%", maxWidth: 510, marginInline: "auto" }}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full h-auto block"
        role="img"
        aria-label="竞品矩阵图：横轴为文本编辑能力，纵轴为视觉包装能力"
      >
        {/* mid lines */}
        <line x1={toX(50)} y1={y1} x2={toX(50)} y2={y2} stroke="var(--color-edge)" strokeWidth="0.5" strokeDasharray="2 3" />
        <line x1={x1} y1={toY(50)} x2={x2} y2={toY(50)} stroke="var(--color-edge)" strokeWidth="0.5" strokeDasharray="2 3" />

        {/* axes */}
        <line x1={x1} y1={y2} x2={x2} y2={y2} stroke="var(--color-fg)" strokeWidth="1" />
        <line x1={x1} y1={y1} x2={x1} y2={y2} stroke="var(--color-fg)" strokeWidth="1" />

        {/* axis arrows */}
        <polygon points={`${x2},${y2} ${x2 - 6},${y2 - 3} ${x2 - 6},${y2 + 3}`} fill="var(--color-fg)" />
        <polygon points={`${x1},${y1} ${x1 - 3},${y1 + 6} ${x1 + 3},${y1 + 6}`} fill="var(--color-fg)" />

        {/* axis labels */}
        <text
          x={(x1 + x2) / 2}
          y={H - 14}
          textAnchor="middle"
          fontFamily="var(--font-pingfang)"
          fontSize="11"
          fill="var(--color-muted)"
          letterSpacing="1"
        >
          文本编辑能力
        </text>
        <text
          x={16}
          y={(y1 + y2) / 2}
          textAnchor="middle"
          fontFamily="var(--font-pingfang)"
          fontSize="11"
          fill="var(--color-muted)"
          letterSpacing="1"
          transform={`rotate(-90, 16, ${(y1 + y2) / 2})`}
        >
          视觉包装能力
        </text>

        {/* axis end markers */}
        <text x={x1 + 4} y={y2 - 6} fontFamily="var(--font-pingfang)" fontSize="9" fill="var(--color-muted)" letterSpacing="1">低</text>
        <text x={x2 - 4} y={y2 - 6} textAnchor="end" fontFamily="var(--font-pingfang)" fontSize="9" fill="var(--color-muted)" letterSpacing="1">高</text>
        <text x={x1 + 6} y={y1 + 10} fontFamily="var(--font-pingfang)" fontSize="9" fill="var(--color-muted)" letterSpacing="1">高</text>

        {/* clip paths for logo circles */}
        <defs>
          {products.map((p) => {
            const cx = toX(p.x);
            const cy = toY(p.y);
            return (
              <clipPath key={p.name} id={`logo-clip-${p.name}`}>
                <circle cx={cx} cy={cy} r={logoR} />
              </clipPath>
            );
          })}
        </defs>

        {/* products */}
        {products.map((p) => {
          const cx = toX(p.x);
          const cy = toY(p.y);
          const labelX = cx;
          const labelY = cy + (p.dy ?? 0);
          return (
            <g key={p.name}>
              <image
                href={p.logo}
                x={cx - logoR}
                y={cy - logoR}
                width={logoR * 2}
                height={logoR * 2}
                clipPath={`url(#logo-clip-${p.name})`}
                preserveAspectRatio="xMidYMid slice"
              />
              <circle
                cx={cx}
                cy={cy}
                r={logoR}
                fill="none"
                stroke="var(--color-edge)"
                strokeWidth={1}
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                fontFamily="var(--font-pingfang)"
                fontSize="11"
                fontWeight={500}
                fill="var(--color-fg)"
              >
                {p.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
