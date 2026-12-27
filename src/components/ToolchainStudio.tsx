import { useState, type MouseEvent } from "react";
import { CopyButton } from "./CopyButton";
import {
  toolingDocsUrl,
  version,
  vscodeMarketplaceUrl,
  vscodeVersion,
  yanbaoRepository,
  yanbaoVersion
} from "../lib";

const tools = [
  {
    layer: "L0 · 核心",
    name: `yanxu ${version} LTS`,
    line: "28 标准库 · 纤程异步 · TLS 1.3 · 流式 I/O · 独立运行体",
    href: toolingDocsUrl
  },
  {
    layer: "L1 · 包管理",
    name: `yanbao ${yanbaoVersion}`,
    line: "纯言序编写 · 官方与 GitHub 社区搜索/发布 · -j 波次 · 审计",
    href: yanbaoRepository
  },
  {
    layer: "L1 · 编辑器",
    name: `VS Code ${vscodeVersion}`,
    line: "TypeScript 重构 · yanxu LSP 单一事实源 · 1.5 LTS 与 2.0 语法全面支持",
    href: vscodeMarketplaceUrl
  }
];

const workflows = [
  {
    id: "init",
    label: "新建项目",
    cmd: "yanbao init 墨坊 --name 墨坊",
    out: ["✓ 已创建言序项目：墨坊（格式 2 清单）", "  入口：src/主.yx · 权限：默认零授权"]
  },
  {
    id: "add",
    label: "官方装包",
    cmd: 'yanbao add yanxu-web --official --version "^1.2"',
    out: ["↓ get.yanxu.dev/packages/v1/yanxu-web/index.json", "✓ 已锁定 yanxu-web 1.2.0（SHA-256 校验通过）"]
  },
  {
    id: "search",
    label: "社区发现",
    cmd: "yanbao search web",
    out: [
      "↓ get.yanxu.dev/packages/v1/community-index.json（官方 + GitHub 社区）",
      "  [官方] yanxu-web@1.2.0 · 路由、纤程并发、Keep-Alive 与 TLS 1.3 HTTPS",
      "✓ 亦支持 yanbao info <包> 查详情与 yanbao publish --github 一键发布"
    ]
  },
  {
    id: "check",
    label: "增量检查",
    cmd: "yanxu check --json src/主.yx",
    out: ["✓ 增量类型摘要命中（0.118 s / 256 模块基准）", "  0 错误 · 0 警告 · 5 条默认 Lint 通过"]
  },
  {
    id: "migrate",
    label: "2.0 迁移",
    cmd: "yanxu 迁移 --写 .",
    out: ["▸ AST 校验扫描：裸容器泛型补全 · 否则若扁平化 · 弃用模块升级", "✓ 迁移完成（支持 --检查 / --差异 / --json 接入 CI）"]
  },
  {
    id: "workspace",
    label: "并发波次",
    cmd: "yanbao check --workspace -j 4 --keep-going",
    out: ["▸ 波次 1/2：核心模型、协议层（并候纤程并发 4）", "✓ 全部成员检查通过 · 言序.workspace.lock 同步"]
  },
  {
    id: "audit",
    label: "安全审计",
    cmd: "yanbao audit --deny-level medium",
    out: ["▸ 核查来源、锁图、撤回标记与许可清单（12 项）", "✓ 依赖审计通过 · 0 风险发现"]
  }
];

export function ToolchainStudio() {
  const [activeIdx, setActiveIdx] = useState(2);
  const active = workflows[activeIdx];

  function onSlabMove(event: MouseEvent<HTMLAnchorElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
      <div className="shell">
        <div className="act-head act-head-dark">
          <div className="act-head-main">
            <span className="colophon-tag is-dark" aria-hidden="true">贰 · 器用</span>
            <div>
              <h2 id="tooling-title" className="act-title">一套内核，写查装调。</h2>
              <p className="act-sub">编译器、包管理与编辑器共用同一份协议，不养漂移的第二套解析器。</p>
            </div>
          </div>
          <a className="editorial-link is-dark" href={toolingDocsUrl}>
            工具链文档 <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="slab-grid">
          {tools.map((tool) => (
            <a
              key={tool.name}
              href={tool.href}
              className="tool-slab"
              onMouseMove={onSlabMove}
            >
              <div className="slab-top">
                <span className="slab-layer">{tool.layer}</span>
                <span className="slab-arrow" aria-hidden="true">↗</span>
              </div>
              <h3>{tool.name}</h3>
              <p>{tool.line}</p>
            </a>
          ))}
        </div>

        <div className="cli-deck">
          <div className="cli-chips" role="tablist" aria-label="常用命令演示">
            {workflows.map((wf, idx) => (
              <button
                key={wf.id}
                type="button"
                role="tab"
                aria-selected={activeIdx === idx}
                className={`cli-chip ${activeIdx === idx ? "is-active" : ""}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span>{String(idx + 1).padStart(2, "0")}</span>
                {wf.label}
              </button>
            ))}
          </div>

          <div className="cli-screen" role="tabpanel" key={active.id}>
            <div className="cli-cmd-bar">
              <span className="cli-prompt" aria-hidden="true">$</span>
              <code>{active.cmd}</code>
              <CopyButton compact value={active.cmd} label={`复制“${active.label}”命令`} />
            </div>
            <div className="cli-output">
              {active.out.map((line) => (
                <div key={line} className={line.startsWith("✓") ? "is-ok" : ""}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
  );
}
