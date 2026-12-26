import { useState } from "react";
import { CopyButton } from "../components/CopyButton";
import { YanxuCode } from "../components/YanxuCode";
import {
  ecosystemCategories,
  featuredPackageRepos,
  officialPackages,
  type EcosystemCategory
} from "../data/ecosystem-catalog";
import {
  docsUrl,
  ecosystemDocsUrl,
  gettingStartedUrl,
  languageDocsUrl,
  registryUrl,
  repository,
  sitePath,
  toolingDocsUrl,
  unixInstall,
  version,
  vscodeRepository,
  vscodeVersion,
  windowsInstall,
  yanbaoRepository,
  yanbaoUnixInstall,
  yanbaoVersion,
  yanbaoWindowsInstall
} from "../lib";

const proofMetrics = [
  {
    value: "2.13×–3.63×",
    label: "字节码 VM 加速",
    detail: "相对树解释器七轮实测中位数，语义与标准输出双向一致"
  },
  {
    value: "0.118 s",
    label: "256 模块增量检查",
    detail: "跨进程模块类型摘要缓存，单文件改动提速 18.8 倍"
  },
  {
    value: "24 库",
    label: "官方只读注册表",
    detail: "get.yanxu.dev 确定性归档与 SHA-256 校验，一行命令直装"
  },
  {
    value: "6 目标",
    label: "原生跨平台构建",
    detail: "Windows、macOS 与 Linux（x86-64 / ARM64）完整签名与摘要"
  }
];

const capabilities = [
  {
    index: "01",
    title: "渐进类型、继承与统一诊断",
    tag: "YXE / YXW",
    description:
      "支持可选类型标注、泛型内建推断、联合与可空早退收窄，以及跨文件类继承、子类 初始化 与容器/可空子类型协变；配合 YXE1xx–7xx 稳定错误码与 5 条默认 Lint。",
    link: `${languageDocsUrl}basics/`
  },
  {
    index: "02",
    title: "多文件面向对象与门面重导出",
    tag: "v1.2.1 突破",
    description:
      "模块默认私有，以 [公] 引「路径」取 成员 [为 别名]； 实现跨文件类扁平导入与门面聚合；yanxu 文 透明穿透重导出生成 API 文档，全生态 18 个大型库已同步重构。",
    link: `${languageDocsUrl}modules/`
  },
  {
    index: "03",
    title: "双引擎执行与跨进程增量缓存",
    tag: "2.1×–3.6×",
    description:
      "树解释器作为语义真源直接运行源码；字节码 VM 承载 YXB 独立应用并接入 DAP 调试；跨进程增量类型缓存让大型工程保持毫秒级静态检查反馈。",
    link: `${toolingDocsUrl}building-apps/`
  },
  {
    index: "04",
    title: "结构化错误与确定性协作任务",
    tag: "试 / 救 / 并候",
    description:
      "“试、救、抛”携带结构化错误码与精确源码踪迹；异 法、任务<T>、候 与 并候 提供单线程确定性协作并发，在解释器与 VM 中拥有完全一致的执行顺序。",
    link: `${languageDocsUrl}errors/`
  },
  {
    index: "05",
    title: "25 个版本化标准模块与零权限沙箱",
    tag: "默认拒绝",
    description:
      "覆盖文字、字节、文件、网络、套接字、JSON、哈希、正则、日期、进程与测试；15 项宿主能力默认全部拒绝，必须在 言序.toml 显式声明边界。",
    link: `${docsUrl}standard-library/`
  }
];

const vmBenchmarks = [
  { label: "紧致数值循环", ratio: 3.63, note: "VM 比树解释器快 3.63×" },
  { label: "递归函数调用", ratio: 2.94, note: "VM 比树解释器快 2.94×" },
  { label: "对象方法派发", ratio: 2.47, note: "VM 比树解释器快 2.47×" },
  { label: "字典与文字处理", ratio: 2.13, note: "VM 比树解释器快 2.13×" }
];

const toolchainLayers = [
  {
    role: "L0 核心工具链",
    name: `yanxu ${version}`,
    summary: "Rust 实现的编译器、树解释器、字节码 VM、格式化器、文档生成器、LSP 语言服务与 DAP 调试适配器。",
    href: toolingDocsUrl
  },
  {
    role: "L1 纯言序包管理",
    name: `yanbao ${yanbaoVersion}`,
    summary: "100% 言序编写的官方工程工具：--official 直连 24 库官方注册表、-j 拓扑波次工作区调度、本地 publish/yank 与 12 项安全审计。",
    href: yanbaoRepository
  },
  {
    role: "L1 编辑器体验",
    name: `VS Code 扩展 ${vscodeVersion}`,
    summary: "上下文「取」高亮、多层门面符号索引、跨文件引用与安全重命名、代码片段，以及解释器 / 字节码 VM 双运行时调试预设。",
    href: vscodeRepository
  }
];

const workflow = [
  ["检查", "yanxu check --json src/主.yx", "静态类型、弃用提示与默认 Lint"],
  ["格式化", "yanxu fmt --write src/", "统一全角/半角风格与缩进"],
  ["装包", 'yanbao add yanxu-web --official --version "^1.1"', "从 get.yanxu.dev 校验 SHA-256 直装"],
  ["测试", "yanxu test tests --json", "规格测试并发执行与结构化报告"],
  ["文档", "yanxu 文 src/主.yx docs/API.md", "穿透门面重导出生成公开 API 文档"],
  ["工作区", "yanbao check --workspace -j 4 --keep-going", "按依赖图拓扑波次批量验证成员"],
  ["审计", "yanbao audit --deny-level medium", "12 项供应链、来源、许可与撤回检查"]
];

export function HomePage() {
  const [osTab, setOsTab] = useState<"unix" | "windows">("unix");
  const [activeCategory, setActiveCategory] = useState<EcosystemCategory>("all");

  const visiblePackages =
    activeCategory === "all"
      ? officialPackages.filter((pkg) => featuredPackageRepos.includes(pkg.repo))
      : officialPackages.filter((pkg) => pkg.category === activeCategory);

  const quickStartSteps = [
    {
      number: "01",
      title: "安装言序与言包",
      description: "官方短链接安装器自动匹配架构并强制校验 SHA-256，默认仅写入用户目录。",
      command:
        osTab === "unix"
          ? `${unixInstall}\n${yanbaoUnixInstall}`
          : `${windowsInstall}\n${yanbaoWindowsInstall}`
    },
    {
      number: "02",
      title: "初始化并接入官方包",
      description: `生成格式 2 清单与锁文件，使用言包 ${yanbaoVersion} 的 --official 直接从官方注册表添加依赖。`,
      command: 'yanbao init 我的项目 --name 示例\ncd 我的项目 && yanbao add 言验 --official --version "^1.1"'
    },
    {
      number: "03",
      title: "检查、测试与运行",
      description: "在同一套反馈循环中完成静态检查、单元测试、运行源码或编译独立 YXB 应用。",
      command: "yanbao check && yanbao run\nyanbao build --release"
    }
  ];

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Yanxu {version} · 现代中文编程语言</p>
            <h1 id="hero-title">
              以现代中文，
              <span>清晰组织程序。</span>
            </h1>
            <p className="hero-lede">
              言序由 Rust 实现，将现代中文表达与严谨工程边界融为一体：多文件面向对象门面、渐进静态类型、字节码虚拟机、纯言序包管理器与 24 库官方只读注册表，构成一套自洽且可验证的语言体系。
            </p>
            <div className="hero-actions">
              <a className="button-primary" href={gettingStartedUrl}>
                开始使用 <span aria-hidden="true">→</span>
              </a>
              <a className="button-secondary" href={sitePath("download/")}>
                下载 v{version}
              </a>
              <a className="button-ghost" href={docsUrl}>
                阅读文档 <span aria-hidden="true">↗</span>
              </a>
            </div>
            <dl className="hero-release-strip" aria-label="当前正式发布版本">
              <div>
                <dt>语言核心</dt>
                <dd>v{version}</dd>
              </div>
              <div>
                <dt>言包 CLI</dt>
                <dd>v{yanbaoVersion}</dd>
              </div>
              <div>
                <dt>VS Code</dt>
                <dd>v{vscodeVersion}</dd>
              </div>
              <div>
                <dt>开源许可</dt>
                <dd>
                  <a href={repository}>MIT ↗</a>
                </dd>
              </div>
            </dl>
          </div>
          <YanxuCode />
        </div>
      </section>

      <section className="proof-strip" aria-label="实测工程指标">
        <div className="shell proof-grid">
          {proofMetrics.map((metric) => (
            <article className="proof-item" key={metric.label}>
              <strong>{metric.value}</strong>
              <h3>{metric.label}</h3>
              <p>{metric.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="language" className="section-block scroll-target" aria-labelledby="language-title">
        <div className="shell">
          <div className="section-intro language-intro">
            <div>
              <p className="eyebrow">语言设计</p>
              <h2 id="language-title">中文进入语法，也进入工程边界。</h2>
            </div>
            <p>
              言序拒绝停留在英文关键字的机械翻译。声明、控制流、多文件类门面、类型标注、错误踪迹与权限清单均围绕中文阅读节奏设计，同时保留现代工程依赖的确定性与静态可验证性。
            </p>
          </div>
          <div className="principle-list">
            <article>
              <span>01 · 表达清晰</span>
              <h3>读得清程序结构</h3>
              <p>
                单字与双字关键字自然勾勒声明关系与执行层次；全角、半角标点均可输入，统一由 <code>yanxu 格</code> 规整输出。
              </p>
            </article>
            <article>
              <span>02 · 渐进演进</span>
              <h3>脚本与大型工程同源</h3>
              <p>
                小型脚本可省略标注快速试错；长期项目则通过多文件门面、显式类型、权限白名单与完整锁图稳健扩展，无需迁移语言。
              </p>
            </article>
            <article>
              <span>03 · 边界透明</span>
              <h3>默认零权限、可验证交付</h3>
              <p>
                15 项宿主能力默认关闭，依赖锁固定提交与 SHA-256 摘要，树解释器与字节码 VM 以兼容测试语料保证语义一致。
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="capability-band" aria-labelledby="capability-title">
        <div className="shell">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-light">语言能力与实测基线</p>
              <h2 id="capability-title">足够完整，也明确说明边界。</h2>
            </div>
            <a className="text-link" href={languageDocsUrl}>
              阅读语言指南 <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="capability-list">
            {capabilities.map((item) => (
              <a href={item.link} className="capability-item" key={item.index}>
                <span className="capability-index">{item.index}</span>
                <div className="capability-title-col">
                  <h3>{item.title}</h3>
                  <small>{item.tag}</small>
                </div>
                <p>{item.description}</p>
                <span className="capability-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          <div className="benchmark-panel" aria-label="字节码虚拟机实测加速比">
            <div className="benchmark-head">
              <div>
                <span>基准实测 · 树解释器 = 1.00×</span>
                <h3>字节码 VM 吞吐跃迁</h3>
              </div>
              <p>数据源自核心基准七轮中位数实测（1.2+ 默认开启相同语义契约，无 JIT 依赖）。</p>
            </div>
            <div className="benchmark-bars">
              {vmBenchmarks.map((item) => (
                <div className="benchmark-row" key={item.label}>
                  <span className="benchmark-name">{item.label}</span>
                  <div className="benchmark-track" aria-hidden="true">
                    <div
                      className="benchmark-fill"
                      style={{ width: `${Math.min(100, (item.ratio / 4) * 100)}%` }}
                    />
                  </div>
                  <strong className="benchmark-val" title={item.note}>
                    {item.ratio.toFixed(2)}×
                  </strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="tooling" className="section-block scroll-target" aria-labelledby="tooling-title">
        <div className="shell">
          <div className="tooling-layout">
            <div className="tooling-copy">
              <p className="eyebrow">一体化工程工具链</p>
              <h2 id="tooling-title">让反馈循环保持短而明确。</h2>
              <p>
                语言核心、纯言序包管理器与 VS Code 扩展共享同一套版本化工程协议、格式化器与 LSP/DAP 实现，不维护互相漂移的第二套解析器。
              </p>
              <div className="toolchain-cards">
                {toolchainLayers.map((layer) => (
                  <a href={layer.href} className="toolchain-card" key={layer.name}>
                    <div className="toolchain-card-top">
                      <span>{layer.role}</span>
                      <strong>{layer.name}</strong>
                    </div>
                    <p>{layer.summary}</p>
                  </a>
                ))}
              </div>
            </div>
            <div className="workflow-panel">
              <div className="workflow-panel-head">
                <span>日常开发命令</span>
                <a className="text-link" href={toolingDocsUrl}>
                  全部工具文档 <span aria-hidden="true">→</span>
                </a>
              </div>
              <ol className="workflow-list" aria-label="言序开发流程">
                {workflow.map(([label, command, note], index) => (
                  <li key={label}>
                    <div className="workflow-row-top">
                      <span className="workflow-idx">{String(index + 1).padStart(2, "0")}</span>
                      <strong>{label}</strong>
                      <small>{note}</small>
                    </div>
                    <div className="workflow-cmd-line">
                      <code>{command}</code>
                      <CopyButton compact value={command} label={`复制“${label}”命令`} />
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="quickstart-band" aria-labelledby="quickstart-title">
        <div className="shell">
          <div className="section-heading-row quickstart-heading">
            <div>
              <p className="eyebrow eyebrow-light">快速开始</p>
              <h2 id="quickstart-title">三步启动你的言序项目。</h2>
            </div>
            <div className="os-switcher" role="tablist" aria-label="操作系统安装脚本切换">
              <button
                type="button"
                role="tab"
                aria-selected={osTab === "unix"}
                className={osTab === "unix" ? "is-active" : ""}
                onClick={() => setOsTab("unix")}
              >
                macOS / Linux
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={osTab === "windows"}
                className={osTab === "windows" ? "is-active" : ""}
                onClick={() => setOsTab("windows")}
              >
                Windows PowerShell
              </button>
            </div>
          </div>
          <ol className="quickstart-list">
            {quickStartSteps.map((step) => (
              <li key={step.number}>
                <div className="quickstart-step-heading">
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                </div>
                <p>{step.description}</p>
                <div className="command-row">
                  <code>{step.command}</code>
                  <CopyButton compact value={step.command} label={`复制“${step.title}”命令`} />
                </div>
              </li>
            ))}
          </ol>
          <div className="quickstart-footer">
            <a className="button-on-dark" href={gettingStartedUrl}>打开完整入门教程</a>
            <a className="text-link-on-dark" href={sitePath("download/")}>查看全部 6 平台归档下载 →</a>
          </div>
        </div>
      </section>

      <section id="ecosystem" className="section-block scroll-target" aria-labelledby="ecosystem-title">
        <div className="shell">
          <div className="section-intro">
            <div>
              <p className="eyebrow">官方生态与包注册表</p>
              <h2 id="ecosystem-title">24 个官方库，一行命令校验直装。</h2>
            </div>
            <p>
              语言核心保持克制与稳定，业务能力由独立版本化的官方生态库承载。全部 24 个官方库已接入 <code>get.yanxu.dev</code> 只读包注册表，每个版本均从固定提交可复现打包并校验 SHA-256。
            </p>
          </div>

          <div className="ecosystem-toolbar">
            <div className="ecosystem-filters" role="tablist" aria-label="生态分类筛选">
              {ecosystemCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`filter-pill ${activeCategory === cat.id ? "is-active" : ""}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  {cat.label}
                  <span>{cat.count}</span>
                </button>
              ))}
            </div>
            <div className="ecosystem-toolbar-links">
              <a className="text-link" href={registryUrl}>
                打开 24 库注册表 <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href={ecosystemDocsUrl}>
                阅读生态文档 <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="pkg-showcase-grid">
            {visiblePackages.map((pkg) => (
              <article className="pkg-showcase-card" key={pkg.repo}>
                <div className="pkg-showcase-head">
                  <div>
                    <span className="pkg-showcase-cat">{pkg.categoryLabel}</span>
                    <h3>
                      <a href={pkg.docsHref}>{pkg.name}</a>
                    </h3>
                  </div>
                  <div className="pkg-showcase-meta">
                    <span className="pkg-ver-tag">v{pkg.version}</span>
                    {pkg.native ? <span className="pkg-native-tag">ABI v2</span> : null}
                  </div>
                </div>
                <p>{pkg.description}</p>
                <div className="pkg-install-row">
                  <code>{pkg.installCmd}</code>
                  <CopyButton compact value={pkg.installCmd} label={`复制 ${pkg.name} 安装命令`} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-section" aria-labelledby="closing-title">
        <div className="shell">
          <div className="closing-panel">
            <p className="eyebrow eyebrow-light">立即开始</p>
            <h2 id="closing-title">用清晰的中文结构，交付下一份可靠软件。</h2>
            <p className="closing-lede">
              从 5 分钟入门教程出发，体验多文件面向对象模块、增量静态检查、字节码 VM 与 24 库官方只读注册表。
            </p>
            <div className="closing-actions">
              <a className="button-on-dark" href={gettingStartedUrl}>阅读入门指南 →</a>
              <a className="text-link-on-dark" href={sitePath("download/")}>下载言序 {version}</a>
              <a className="text-link-on-dark" href={registryUrl}>浏览官方包注册表 ↗</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
