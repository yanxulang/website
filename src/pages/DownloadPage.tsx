import { useEffect, useState, type ReactNode } from "react";
import { CopyButton } from "../components/CopyButton";
import {
  binaryDownloadsReady,
  gettingStartedUrl,
  languageDocsUrl,
  registryUrl,
  releaseDownloadUrl,
  releaseUrl,
  sourceArchiveUrl,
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

type OS = "windows" | "macos" | "linux" | "unknown";

const platforms = [
  {
    id: "windows",
    symbol: "WIN",
    title: "Windows",
    description: "Windows 10 / 11",
    bullets: ["x86-64：Intel / AMD", "ARM64：Snapdragon", "ZIP 便携归档 + 独立 SHA-256"],
    primary: ["下载 x86-64", "yanxu-x86_64-pc-windows-msvc.zip"],
    secondary: ["下载 ARM64", "yanxu-aarch64-pc-windows-msvc.zip"]
  },
  {
    id: "macos",
    symbol: "MAC",
    title: "macOS",
    description: "macOS 12 及更新版本",
    bullets: ["Apple Silicon：M1 及更新", "Intel x86-64", "tar.gz 归档 + 独立 SHA-256"],
    primary: ["下载 Apple Silicon", "yanxu-aarch64-apple-darwin.tar.gz"],
    secondary: ["下载 Intel", "yanxu-x86_64-apple-darwin.tar.gz"]
  },
  {
    id: "linux",
    symbol: "LIN",
    title: "Linux",
    description: "常见 GNU/Linux 发行版",
    bullets: ["x86-64 与 ARM64", "GNU C 运行时", "tar.gz 归档 + 独立 SHA-256"],
    primary: ["下载 x86-64", "yanxu-x86_64-unknown-linux-gnu.tar.gz"],
    secondary: ["下载 ARM64", "yanxu-aarch64-unknown-linux-gnu.tar.gz"]
  }
] as const;

const installers = [
  ["macOS / Linux", unixInstall],
  ["Windows", windowsInstall],
  ["Cargo", `cargo install --git https://github.com/YanXuLang/yanxu --tag v${version}`]
] as const;

const releaseHighlights = [
  {
    index: "01",
    title: "多文件面向对象与门面重导出",
    description: `言序 ${version} 新增 [公] 引「路径」取 成员 [为 别名]；，打通跨文件类扁平导入与公开门面聚合，全生态 18 个大型库已同步重构。`,
    link: `${languageDocsUrl}modules/`
  },
  {
    index: "02",
    title: "字节码 VM、增量缓存与诊断体系",
    description: "字节码 VM 实测提速 2.13×–3.63×，跨进程增量类型缓存将 256 模块检查降至 0.118 s，配合 YXE1xx–7xx 统一诊断与 5 条默认 Lint。",
    link: `${languageDocsUrl}basics/`
  },
  {
    index: "03",
    title: `言包 ${yanbaoVersion} 与 24 库官方注册表`,
    description: "新增 --official/--官方 直连 get.yanxu.dev 官方只读包注册表（24 个官方生态库），内置 -j 工作区波次调度、本地 publish/yank 与 12 项供应链审计。",
    link: registryUrl
  },
  {
    index: "04",
    title: `VS Code 扩展 ${vscodeVersion} 与 M4 工具链`,
    description: "上下文「取」语法高亮、多层门面符号索引与离线补全、跨文件引用与安全重命名，以及支持解释器 / 字节码 VM 双运行时的 DAP 调试。",
    link: `${vscodeRepository}/releases/tag/v${vscodeVersion}`
  }
] as const;

export function DownloadPage() {
  const [os, setOs] = useState<OS>("unknown");
  const [tab, setTab] = useState(0);
  const [yanbaoTab, setYanbaoTab] = useState<"unix" | "windows">("unix");

  useEffect(() => {
    const agent = navigator.userAgent;
    const detected: OS = /Windows/i.test(agent)
      ? "windows"
      : /Macintosh|Mac OS X/i.test(agent)
        ? "macos"
        : /Linux/i.test(agent)
          ? "linux"
          : "unknown";
    setOs(detected);
    if (detected === "windows") {
      setTab(1);
      setYanbaoTab("windows");
    }
  }, []);

  const osLabel = {
    windows: "Windows",
    macos: "macOS",
    linux: "Linux",
    unknown: "当前平台"
  }[os];

  const yanbaoCmd = yanbaoTab === "unix" ? yanbaoUnixInstall : yanbaoWindowsInstall;

  return (
    <>
      <header className="page-hero">
        <div className="shell page-hero-grid">
          <div>
            <p className="breadcrumb"><a href="../">言序</a><span>/</span>下载</p>
            <p className="eyebrow">稳定基线 · 核心 {version} · 言包 {yanbaoVersion}</p>
            <h1>在你的系统上运行言序。</h1>
            <p>
              正式 Release 为 Windows、macOS 与 Linux 的 x86-64 / ARM64 六大目标提供归档、独立 SHA-256、CycloneDX 1.5 SBOM 与构建来源证明。安装后即可使用静态检查、格式化、文档生成、规格测试与字节码应用构建。
            </p>
          </div>
          <div className="download-recommendation">
            <span>检测到平台</span>
            <strong>{osLabel}</strong>
            <p>下方已为你高亮对应平台构建，也可直接使用命令行安装脚本自动匹配架构并验证摘要。</p>
            <div className="download-rec-links">
              <a href={releaseUrl}>v{version} Release <span aria-hidden="true">↗</span></a>
              <a href={registryUrl}>24 库包注册表 <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
      </header>

      <section className="section-block" aria-labelledby="platform-title">
        <div className="shell">
          <div className="section-heading-row compact-heading">
            <div>
              <p className="eyebrow">六平台正式归档</p>
              <h2 id="platform-title">选择目标与架构。</h2>
            </div>
            <p>归档适合离线部署、CI 缓存与固定版本；日常开发环境可直接使用下方一行安装脚本。</p>
          </div>
          <div className="platform-grid">
            {platforms.map((platform) => (
              <article
                key={platform.id}
                className={`platform-item ${os === platform.id ? "is-recommended" : ""}`}
              >
                <div className="platform-heading">
                  <span>{platform.symbol}</span>
                  {os === platform.id ? <small>推荐当前系统</small> : null}
                </div>
                <h3>{platform.title}</h3>
                <p>{platform.description}</p>
                <ul>{platform.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
                <div className="platform-actions">
                  {binaryDownloadsReady ? (
                    <>
                      <a className="button-primary" href={`${releaseDownloadUrl}/${platform.primary[1]}`}>
                        {platform.primary[0]}
                      </a>
                      <a href={`${releaseDownloadUrl}/${platform.secondary[1]}`}>
                        {platform.secondary[0]} <span aria-hidden="true">↓</span>
                      </a>
                    </>
                  ) : (
                    <>
                      <a className="button-primary" href={releaseUrl}>查看构建状态</a>
                      <a href={sourceArchiveUrl}>下载源码归档</a>
                    </>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="installer-band" aria-labelledby="installer-title">
        <div className="shell installer-layout">
          <div>
            <p className="eyebrow">命令行安装器</p>
            <h2 id="installer-title">自动匹配构建并校验 SHA-256。</h2>
            <p>
              安装器仅从 GitHub Releases 下载正式制品，核对独立摘要后写入用户目录；不需要管理员权限，也不驻留后台服务。
            </p>
          </div>
          <div className="installer-terminal">
            <div role="tablist" aria-label="安装命令">
              {installers.map(([label], index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setTab(index)}
                  role="tab"
                  aria-controls="install-command"
                  aria-selected={tab === index}
                  tabIndex={tab === index ? 0 : -1}
                >
                  {label}
                </button>
              ))}
            </div>
            <div id="install-command" role="tabpanel" className="command-row command-row-dark">
              <code>{installers[tab][1]}</code>
              <CopyButton value={installers[tab][1]} compact />
            </div>
          </div>
          <div className="installer-notes">
            <Info title="固定版本">
              设置 <code className="inline-code">YANXU_VERSION={version}</code> 后运行脚本即可锁定版本。
            </Info>
            <Info title="自定义目录">
              使用 <code className="inline-code">YANXU_INSTALL_DIR</code> 指定用户安装位置。
            </Info>
            <Info title="验证安装">
              运行 <code className="inline-code">yanxu --version</code>，应输出“言序 {version}”。
            </Info>
          </div>
        </div>
      </section>

      <section className="capability-band" aria-labelledby="highlights-title">
        <div className="shell">
          <div className="section-heading-row">
            <div>
              <p className="eyebrow eyebrow-light">版本亮点 · 核心 {version} / 言包 {yanbaoVersion}</p>
              <h2 id="highlights-title">多文件面向对象与完整分发闭环。</h2>
            </div>
            <a className="text-link" href={releaseUrl}>
              查看全部发布说明 <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="capability-list">
            {releaseHighlights.map((item) => (
              <a href={item.link} className="capability-item" key={item.index}>
                <span className="capability-index">{item.index}</span>
                <div className="capability-title-col">
                  <h3>{item.title}</h3>
                </div>
                <p>{item.description}</p>
                <span className="capability-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="vscode" className="section-block scroll-target" aria-labelledby="tools-title">
        <div className="shell tools-layout">
          <div className="section-intro tools-intro">
            <div>
              <p className="eyebrow">配套工具链</p>
              <h2 id="tools-title">包管理、官方注册表与编辑器。</h2>
            </div>
            <p>
              核心安装完成后，推荐同时安装纯言序包管理器言包 {yanbaoVersion} 与 VS Code 扩展 {vscodeVersion}，直接解锁 24 库官方注册表与完整 IDE 体验。
            </p>
          </div>
          <div className="tool-downloads">
            <article>
              <span>项目、工作区与注册表</span>
              <h3>言包 {yanbaoVersion}</h3>
              <p>
                100% 纯言序官方工程工具。支持 <code>--official</code> 直连 24 库官方注册表、<code>-j</code> 工作区波次调度、可恢复事务、本地 <code>publish</code>/<code>yank</code> 与 12 项供应链安全审计。
              </p>
              <div className="mini-tabs" role="tablist" aria-label="言包安装系统切换">
                <button
                  type="button"
                  role="tab"
                  aria-selected={yanbaoTab === "unix"}
                  className={yanbaoTab === "unix" ? "is-active" : ""}
                  onClick={() => setYanbaoTab("unix")}
                >
                  macOS / Linux
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={yanbaoTab === "windows"}
                  className={yanbaoTab === "windows" ? "is-active" : ""}
                  onClick={() => setYanbaoTab("windows")}
                >
                  Windows
                </button>
              </div>
              <div className="command-row">
                <code>{yanbaoCmd}</code>
                <CopyButton compact value={yanbaoCmd} label="复制言包安装命令" />
              </div>
              <a className="text-link" href={`${yanbaoRepository}/releases/tag/v${yanbaoVersion}`}>
                查看言包 v{yanbaoVersion} Release <span aria-hidden="true">↗</span>
              </a>
            </article>
            <article>
              <span>编辑器与调试器</span>
              <h3>VS Code 扩展 {vscodeVersion}</h3>
              <p>
                支持多文件门面 <code>[公] 引…取…</code> 上下文语法高亮、多层门面符号索引、离线补全、LSP 跨文件引用与安全重命名，以及解释器 / 字节码 VM 双运行时 DAP 调试。
              </p>
              <div className="tool-feature-tags">
                <span>上下文「取」高亮</span>
                <span>多层门面索引</span>
                <span>DAP VM 调试</span>
                <span>规格测试面板</span>
              </div>
              <a className="text-link" href={`${vscodeRepository}/releases/tag/v${vscodeVersion}`}>
                下载 yanxu-language-{vscodeVersion}.vsix <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      <section className="verification-band" aria-labelledby="verification-title">
        <div className="shell">
          <div className="section-heading-row compact-heading">
            <div>
              <p className="eyebrow">供应链与可验证性</p>
              <h2 id="verification-title">每份制品与注册表包都可核验。</h2>
            </div>
            <div className="verification-actions">
              <a className="button-secondary" href={gettingStartedUrl}>阅读安装文档</a>
              <a className="text-link" href={toolingDocsUrl}>工具链说明 →</a>
            </div>
          </div>
          <div className="verification-grid">
            <Info title="SHA-256 与 SBOM">
              每个平台归档附带独立 SHA-256、CycloneDX 1.5 SBOM 与构建来源证明，安装器自动核对摘要。
            </Info>
            <Info title="可复现官方注册表">
              <a href={registryUrl}>get.yanxu.dev/packages/</a> 全部 24 个官方库均由 GitHub Actions 从固定提交逐字节复现并校验。
            </Info>
            <Info title="源码完全可得">
              <a href={sourceArchiveUrl}>下载 v{version} 源码归档</a>，或直接从公开 Git 仓库独立构建验证。
            </Info>
          </div>
        </div>
      </section>
    </>
  );
}

function Info({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="info-item">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
