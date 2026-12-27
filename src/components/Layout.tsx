import { useEffect, useState, type ReactNode } from "react";
import {
  docsUrl,
  gettingStartedUrl,
  hubRepository,
  languageDocsUrl,
  registryUrl,
  repository,
  sitePath,
  toolingDocsUrl,
  version,
  yanbaoVersion
} from "../lib";

export type Page = "home" | "download" | "not-found";

const links = [
  { label: "语言", href: sitePath("#language") },
  { label: "工具链", href: sitePath("#tooling") },
  { label: "生态", href: sitePath("#ecosystem") },
  { label: "注册表", href: registryUrl, external: true },
  { label: "文档", href: docsUrl, external: true },
  { label: "GitHub", href: hubRepository, external: true }
];

function Brand() {
  return (
    <a href={sitePath()} className="brand" aria-label="言序首页">
      <img src={sitePath("icon.svg")} alt="" width="34" height="34" />
      <span>
        <strong>言序</strong>
        <small>v{version}</small>
      </span>
    </a>
  );
}

export function Layout({ page, children }: { page: Page; children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("yanxu-theme");
    const initial = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(initial);
    document.documentElement.classList.toggle("dark", initial);

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("yanxu-theme", next ? "dark" : "light");
  }

  return (
    <>
      <div className="paper-grain" aria-hidden="true" />
      <div
        className="scroll-thread"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
        aria-hidden="true"
      />
      <a href="#main" className="skip-link">跳到正文</a>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="shell site-nav" aria-label="主导航">
          <Brand />
          <div id="primary-navigation" className={`nav-links ${menuOpen ? "is-open" : ""}`}>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
                {link.external ? <span aria-hidden="true">↗</span> : null}
              </a>
            ))}
            <a
              className="btn-seal mobile-drawer-cta"
              href={sitePath("download/")}
              onClick={() => setMenuOpen(false)}
            >
              下载 v{version}
            </a>
          </div>
          <div className="nav-actions">
            <button
              type="button"
              onClick={toggleTheme}
              className="theme-seal"
              aria-label={dark ? "切换到浅色主题" : "切换到深色主题"}
              title={dark ? "切换到浅色主题" : "切换到深色主题"}
            >
              <span aria-hidden="true">{dark ? "日" : "夜"}</span>
            </button>
            <a className="btn-seal nav-cta" href={sitePath("download/")}>
              下载 v{version}
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="menu-toggle"
              aria-label={menuOpen ? "关闭导航" : "打开导航"}
              aria-controls="primary-navigation"
              aria-expanded={menuOpen}
            >
              <span aria-hidden="true">{menuOpen ? "×" : "≡"}</span>
            </button>
          </div>
        </nav>
      </header>

      <main id="main" data-page={page}>{children}</main>

      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div className="footer-brand">
              <Brand />
              <p>现代中文编程语言。Rust 编写，MIT 开源。</p>
              <p className="footer-meta">
                核心 {version} LTS · 言包 {yanbaoVersion} · 28 标准库 · 24 官方包
              </p>
            </div>
            <FooterColumn
              title="阅读"
              links={[
                ["5 分钟入门", gettingStartedUrl],
                ["语言手册", languageDocsUrl],
                ["标准库", `${docsUrl}standard-library/`],
                ["迁移与参考", `${docsUrl}reference/`]
              ]}
            />
            <FooterColumn
              title="工具"
              links={[
                ["下载中心", sitePath("download/")],
                ["官方注册表", registryUrl],
                ["言包 CLI", `${toolingDocsUrl}package-manager/`],
                ["VS Code 扩展", `${toolingDocsUrl}vscode/`]
              ]}
            />
            <FooterColumn
              title="开源"
              links={[
                ["YanXuLang 组织", "https://github.com/YanXuLang"],
                ["语言核心", hubRepository],
                ["问题反馈", `${repository}/issues`],
                ["参与贡献", `${repository}/blob/main/CONTRIBUTING.md`]
              ]}
            />
          </div>
          <div className="footer-bottom">
            <span>© 2026 言序贡献者</span>
            <span>清单 2 · 字节码 2 · ABI v1/v2 · MIT</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function FooterColumn({ title, links: items }: { title: string; links: Array<[string, string]> }) {
  return (
    <div className="footer-column">
      <strong>{title}</strong>
      <div>
        {items.map(([label, href]) => (
          <a key={label} href={href}>{label}</a>
        ))}
      </div>
    </div>
  );
}
