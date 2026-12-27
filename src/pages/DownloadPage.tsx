import { useEffect, useState } from "react";
import { CopyButton } from "../components/CopyButton";
import {
  binaryDownloadsReady,
  gettingStartedUrl,
  registryCommunityIndexUrl,
  registryUrl,
  releaseDownloadUrl,
  releaseUrl,
  sourceArchiveUrl,
  toolingDocsUrl,
  unixInstall,
  v2DocsUrl,
  v2MigrationUrl,
  version,
  vscodeMarketplaceUrl,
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
    id: "macos" as const,
    tag: "MAC",
    title: "macOS",
    spec: "macOS 12+ · tar.gz + SHA-256",
    primary: ["Apple Silicon", "yanxu-aarch64-apple-darwin.tar.gz"],
    secondary: ["Intel x86-64", "yanxu-x86_64-apple-darwin.tar.gz"]
  },
  {
    id: "windows" as const,
    tag: "WIN",
    title: "Windows",
    spec: "Windows 10/11 · ZIP + SHA-256",
    primary: ["x86-64", "yanxu-x86_64-pc-windows-msvc.zip"],
    secondary: ["ARM64", "yanxu-aarch64-pc-windows-msvc.zip"]
  },
  {
    id: "linux" as const,
    tag: "LIN",
    title: "Linux",
    spec: "GNU/Linux · tar.gz + SHA-256",
    primary: ["x86-64", "yanxu-x86_64-unknown-linux-gnu.tar.gz"],
    secondary: ["ARM64", "yanxu-aarch64-unknown-linux-gnu.tar.gz"]
  }
];

const installers = [
  ["macOS / Linux", `${unixInstall}\n${yanbaoUnixInstall}`],
  ["Windows", `${windowsInstall}\n${yanbaoWindowsInstall}`],
  ["Cargo 源码", `cargo install --git https://github.com/YanXuLang/yanxu --tag v${version}`]
] as const;

export function DownloadPage() {
  const [os, setOs] = useState<OS>("unknown");
  const [tab, setTab] = useState(0);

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
    if (detected === "windows") setTab(1);
  }, []);

  const osLabel = {
    windows: "Windows",
    macos: "macOS",
    linux: "Linux",
    unknown: "全平台"
  }[os];

  return (
    <>
      <header className="dl-hero">
        <div className="shell dl-hero-grid">
          <div>
            <p className="hero-kicker">
              <a href="../">言序</a>
              <i>/</i>
              <span>DOWNLOAD · v{version} LTS</span>
            </p>
            <h1 className="dl-title">获取言序。</h1>
            <p className="hero-lede">
              六大原生目标、28 个标准库、独立 SHA-256、CycloneDX 1.5 SBOM，全量开源可复现。
            </p>
          </div>
          <div className="dl-detect-box">
            <span>当前系统</span>
            <strong>{osLabel}</strong>
            <div className="dl-detect-links">
              <a href={releaseUrl}>v{version} LTS Release ↗</a>
              <a href={registryUrl}>24 库注册表 ↗</a>
              <a href={v2DocsUrl}>2.0 Beta 新特性 ↗</a>
              <a href={v2MigrationUrl}>2.0 迁移指南 ↗</a>
            </div>
          </div>
        </div>
      </header>

      <section className="act" aria-labelledby="installer-title">
        <div className="shell">
          <div className="act-head">
            <div className="act-head-main">
              <span className="colophon-tag" aria-hidden="true">壹 · 脚本</span>
              <div>
                <h2 id="installer-title" className="act-title">一行装好核心与言包。</h2>
                <p className="act-sub">自动识别架构、核验 SHA-256、仅写入用户目录。</p>
              </div>
            </div>
            <a className="editorial-link" href={gettingStartedUrl}>
              安装说明 →
            </a>
          </div>

          <div className="dl-terminal">
            <div className="dl-term-bar">
              <div className="seg-toggle is-dark" role="tablist" aria-label="安装命令平台切换">
                {installers.map(([label], index) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    aria-selected={tab === index}
                    className={tab === index ? "is-active" : ""}
                    onClick={() => setTab(index)}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <CopyButton value={installers[tab][1]} compact />
            </div>
            <pre>
              <code>{installers[tab][1]}</code>
            </pre>
            <div className="dl-term-hints">
              <span>固定版本：<code>YANXU_VERSION={version}</code></span>
              <span>自定目录：<code>YANXU_INSTALL_DIR</code></span>
              <span>验收：<code>yanxu --version</code></span>
            </div>
          </div>
        </div>
      </section>

      <section className="act act-hairline" aria-labelledby="platform-title">
        <div className="shell">
          <div className="act-head">
            <div className="act-head-main">
              <span className="colophon-tag" aria-hidden="true">贰 · 归档</span>
              <div>
                <h2 id="platform-title" className="act-title">六平台独立归档。</h2>
                <p className="act-sub">适合离线机器与 CI 缓存。</p>
              </div>
            </div>
            <a className="editorial-link" href={sourceArchiveUrl}>
              源码归档 ↓
            </a>
          </div>

          <div className="dl-platform-grid">
            {platforms.map((platform) => (
              <article
                key={platform.id}
                className={`dl-platform-card ${os === platform.id ? "is-detected" : ""}`}
              >
                <div className="dl-platform-top">
                  <span className="dl-platform-tag">{platform.tag}</span>
                  {os === platform.id ? <em className="dl-detected-seal">当前系统</em> : null}
                </div>
                <h3>{platform.title}</h3>
                <p>{platform.spec}</p>
                <div className="dl-platform-btns">
                  {binaryDownloadsReady ? (
                    <>
                      <a className="btn-seal" href={`${releaseDownloadUrl}/${platform.primary[1]}`}>
                        下载 {platform.primary[0]} ↓
                      </a>
                      <a className="btn-outline" href={`${releaseDownloadUrl}/${platform.secondary[1]}`}>
                        {platform.secondary[0]} ↓
                      </a>
                    </>
                  ) : (
                    <a className="btn-seal" href={releaseUrl}>查看发布页 ↗</a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="vscode" className="act act-dark scroll-target" aria-labelledby="tools-title">
        <div className="shell">
          <div className="act-head act-head-dark">
            <div className="act-head-main">
              <span className="colophon-tag is-dark" aria-hidden="true">叁 · 配套</span>
              <div>
                <h2 id="tools-title" className="act-title">包管理与编辑器。</h2>
                <p className="act-sub">直连 24 库官方注册表、GitHub 社区包发现与双运行时调试。</p>
              </div>
            </div>
            <a className="editorial-link is-dark" href={toolingDocsUrl}>
              工具文档 →
            </a>
          </div>

          <div className="dl-tools-grid">
            <article className="dl-tool-slab">
              <span>YANBAO {yanbaoVersion}</span>
              <h3>言包</h3>
              <p>
                纯言序编写 · 原生标准库 1.0 GA 架构。支持官方与 GitHub 社区搜索（search / info）、一键发布（publish --github）、-j 纤程波次与 12 项供应链审计。
              </p>
              <div className="act-head-links">
                <a className="editorial-link is-dark" href={`${yanbaoRepository}/releases/tag/v${yanbaoVersion}`}>
                  下载 v{yanbaoVersion} Release ↗
                </a>
                <a className="editorial-link is-dark" href={registryCommunityIndexUrl}>
                  社区包索引 ↗
                </a>
              </div>
            </article>
            <article className="dl-tool-slab">
              <span>VS CODE {vscodeVersion}</span>
              <h3>VS Code 官方扩展</h3>
              <p>
                严格 TypeScript 重构，全面收敛至 yanxu LSP 单一事实源。完整支持 {version} LTS 与 2.0 演进语法（枚/匹/泛型/只读列）、一键迁移与字节码 VM 断点调试。
              </p>
              <div className="act-head-links">
                <a className="editorial-link is-dark" href={vscodeMarketplaceUrl}>
                  Marketplace 安装 ↗
                </a>
                <a className="editorial-link is-dark" href={`${vscodeRepository}/releases/tag/v${vscodeVersion}`}>
                  下载 .vsix 归档 ↗
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
