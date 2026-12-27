import { useEffect, useRef, useState } from "react";
import { CopyButton } from "../components/CopyButton";
import { EcosystemLedger } from "../components/EcosystemLedger";
import { LanguageLab } from "../components/LanguageLab";
import { LivingGlyphCanvas } from "../components/LivingGlyphCanvas";
import { ToolchainStudio } from "../components/ToolchainStudio";
import { YanxuCode } from "../components/YanxuCode";
import {
  docsUrl,
  gettingStartedUrl,
  registryUrl,
  sitePath,
  unixInstall,
  version,
  windowsInstall,
  yanbaoUnixInstall,
  yanbaoVersion,
  yanbaoWindowsInstall
} from "../lib";

const marqueeTokens = [
  "类 鹤 承 生灵",
  `${version} LTS · 28 个标准库`,
  "2.0 Beta · 枚 / 匹 / 泛型 / 只读列",
  "3.63× 字节码 VM",
  "纤程并发 · TLS 1.3 HTTPS",
  "VS Code 2.0 · TypeScript + LSP",
  `言包 ${yanbaoVersion} · GitHub 社区发现`,
  "15 项能力默认零权限"
];

const heroNumbers = [
  { target: 3.63, decimals: 2, suffix: "×", label: "字节码 VM 加速", sub: "相对解释器峰值实测" },
  { target: 28, decimals: 0, suffix: "", label: "内置标准库模块", sub: "纤程异步 · TLS 1.3 · 流式 I/O" },
  { target: 24, decimals: 0, suffix: "", label: "官方只读包", sub: "官方直装 + GitHub 社区发现" },
  { target: 0, decimals: 0, suffix: "", label: "默认宿主权限", sub: "清单写明才放行" }
];

function CountNumber({
  target,
  decimals,
  suffix,
  active
}: {
  target: number;
  decimals: number;
  suffix: string;
  active: boolean;
}) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    if (!active || target === 0) {
      setVal(target);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 520;
    function tick(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = window.requestAnimationFrame(tick);
      else setVal(target);
    }
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [active, target]);

  return (
    <strong>
      {val.toFixed(decimals)}
      {suffix}
    </strong>
  );
}

export function HomePage() {
  const [osTab, setOsTab] = useState<"unix" | "windows">("unix");
  const [metricsVisible, setMetricsVisible] = useState(false);
  const metricsRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMetricsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const installCmd = osTab === "unix" ? unixInstall : windowsInstall;
  const setupSnippet =
    osTab === "unix"
      ? `${unixInstall}\n${yanbaoUnixInstall}\nyanbao init 墨坊 --name 墨坊 && cd 墨坊 && yanbao add 言验 --official`
      : `${windowsInstall}\n${yanbaoWindowsInstall}\nyanbao init 墨坊 --name 墨坊; Set-Location 墨坊; yanbao add 言验 --official`;

  return (
    <>
      <section className="hero-act" aria-labelledby="hero-title">
        <LivingGlyphCanvas />
        <div className="shell hero-shell">
          <aside className="hero-marginalia" aria-hidden="true">
            <span>言序 · 壹点伍 LTS</span>
            <i />
            <span>二〇二六 · 开源</span>
          </aside>

          <div className="hero-main">
            <div className="hero-copy">
              <p className="hero-kicker">
                <span>YANXU {version} LTS</span>
                <i>/</i>
                <span>YANBAO {yanbaoVersion}</span>
              </p>
              <h1 id="hero-title" className="hero-display">
                <span>写中文，</span>
                <span className="hero-emphasis">
                  跑原生。
                  <svg className="brush-underline" viewBox="0 0 260 16" fill="none" aria-hidden="true">
                    <path
                      d="M4 11.5C64 4.5 178 2.5 256 9.5"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>
              <p className="hero-lede">
                Rust 实现的现代中文编程语言。一字一义，28 个标准库、纤程异步与多文件工程。
              </p>

              <div className="hero-cta-row">
                <a className="btn-seal btn-lg" href={gettingStartedUrl}>
                  5 分钟上手 <span aria-hidden="true">→</span>
                </a>
                <a className="btn-outline btn-lg" href={docsUrl}>
                  阅读文档 <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="hero-install-bar">
                <div className="hero-os-mini" role="tablist" aria-label="切换安装脚本系统">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={osTab === "unix"}
                    className={osTab === "unix" ? "is-active" : ""}
                    onClick={() => setOsTab("unix")}
                  >
                    Unix
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={osTab === "windows"}
                    className={osTab === "windows" ? "is-active" : ""}
                    onClick={() => setOsTab("windows")}
                  >
                    Win
                  </button>
                </div>
                <code>{installCmd}</code>
                <CopyButton compact value={installCmd} label="复制言序安装命令" />
              </div>
            </div>

            <div className="hero-workbench">
              <YanxuCode />
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-ribbon" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeTokens, ...marqueeTokens].map((item, idx) => (
            <span key={idx} className="marquee-item">
              <b>{item}</b>
              <i />
            </span>
          ))}
        </div>
      </div>

      <section ref={metricsRef} className="numbers-act" aria-label="实测工程指标">
        <div className="shell numbers-grid">
          {heroNumbers.map((item) => (
            <div className="number-cell" key={item.label}>
              <CountNumber
                target={item.target}
                decimals={item.decimals}
                suffix={item.suffix}
                active={metricsVisible}
              />
              <span>{item.label}</span>
              <small>{item.sub}</small>
            </div>
          ))}
        </div>
      </section>

      <section id="language" className="act act-lab scroll-target" aria-labelledby="lab-title">
        <LanguageLab />
      </section>

      <section id="tooling" className="act act-dark scroll-target" aria-labelledby="tooling-title">
        <ToolchainStudio />
      </section>

      <section id="ecosystem" className="act act-ledger scroll-target" aria-labelledby="ecosystem-title">
        <EcosystemLedger />
      </section>

      <section className="closing-poster" aria-labelledby="closing-title">
        <span className="poster-watermark" aria-hidden="true">言序</span>
        <div className="shell poster-inner">
          <div className="poster-copy">
            <span className="colophon-tag" aria-hidden="true">肆 · 启程</span>
            <h2 id="closing-title">写下第一行中文代码。</h2>
            <div className="poster-actions">
              <a className="btn-seal btn-lg" href={gettingStartedUrl}>
                开始使用 <span aria-hidden="true">→</span>
              </a>
              <a className="btn-outline btn-lg" href={sitePath("download/")}>
                六平台下载
              </a>
              <a className="editorial-link" href={registryUrl}>
                24 库注册表 <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="poster-terminal">
            <div className="poster-term-bar">
              <div className="seg-toggle is-dark" role="tablist" aria-label="切换快速开始平台">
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
                  Windows
                </button>
              </div>
              <CopyButton compact value={setupSnippet} label="复制三步上手命令" />
            </div>
            <pre>
              <code>{setupSnippet}</code>
            </pre>
          </div>
        </div>
      </section>
    </>
  );
}
